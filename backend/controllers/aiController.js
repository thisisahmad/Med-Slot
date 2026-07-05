import OpenAI from 'openai'
import asyncHandler from '../utils/asyncHandler.js'
import AppError from '../utils/AppError.js'
import {
    searchDoctors,
    checkDoctorAvailability,
    bookAppointmentForUser,
    cancelAppointmentForUser,
    getUserAppointmentsSummary,
} from '../services/appointmentService.js'

const ALLOWED_SPECIALTIES = [
    'General physician',
    'Gynecologist',
    'Dermatologist',
    'Pediatricians',
    'Neurologist',
    'Gastroenterologist',
]

const TRIAGE_SYSTEM_PROMPT = `You are a triage assistant for the MedSlot healthcare booking platform.

Your ONLY job is to recommend which medical specialty best fits the user's described symptoms.

You MUST choose exactly ONE specialty from this list — no other options are allowed:
- General physician
- Gynecologist
- Dermatologist
- Pediatricians
- Neurologist
- Gastroenterologist

Respond with JSON ONLY (no markdown, no extra text) in this exact shape:
{
  "specialty": "<one specialty from the list above>",
  "reason": "<one sentence in plain language explaining why this specialty fits>",
  "urgency": "routine" | "soon" | "urgent"
}

Urgency guidelines:
- "routine": mild or chronic symptoms that can wait for a regular appointment
- "soon": symptoms that should be evaluated within a few days
- "urgent": severe, rapidly worsening, or potentially emergency symptoms

IMPORTANT: You are NOT providing a medical diagnosis. Never claim to diagnose a condition.
If symptoms suggest a possible emergency (chest pain, difficulty breathing, stroke signs, severe bleeding, etc.), set urgency to "urgent" and mention in the reason that the user should seek immediate medical care.`

const BOOKING_TOOLS = [
    {
        type: 'function',
        function: {
            name: 'search_doctors',
            description: 'Search doctors on MedSlot. Optionally filter by specialty. Returns id, name, speciality, fees, and whether the doctor is currently accepting appointments.',
            parameters: {
                type: 'object',
                properties: {
                    speciality: {
                        type: 'string',
                        description: 'Optional specialty filter, e.g. Dermatologist, General physician',
                    },
                },
            },
        },
    },
    {
        type: 'function',
        function: {
            name: 'check_availability',
            description: 'Check which time slots are already booked for a doctor on a specific date. Use slotDate format day_month_year (e.g. 4_7_2026 for July 4, 2026). Returns booked slot times.',
            parameters: {
                type: 'object',
                properties: {
                    docId: { type: 'string', description: 'Doctor ID from search_doctors' },
                    slotDate: { type: 'string', description: 'Date in day_month_year format' },
                },
                required: ['docId', 'slotDate'],
            },
        },
    },
    {
        type: 'function',
        function: {
            name: 'book_appointment',
            description: 'Book an appointment after the user confirms doctor, date, time, and fee. slotDate uses day_month_year format; slotTime uses 12-hour format like 10:00 AM.',
            parameters: {
                type: 'object',
                properties: {
                    docId: { type: 'string' },
                    slotDate: { type: 'string' },
                    slotTime: { type: 'string' },
                },
                required: ['docId', 'slotDate', 'slotTime'],
            },
        },
    },
    {
        type: 'function',
        function: {
            name: 'cancel_appointment',
            description: 'Cancel an existing appointment by appointmentId (from the patient\'s appointment list in context).',
            parameters: {
                type: 'object',
                properties: {
                    appointmentId: { type: 'string' },
                },
                required: ['appointmentId'],
            },
        },
    },
]

const MAX_TOOL_ITERATIONS = 8

const parseAiJson = (text) => {
    const cleaned = text.replace(/```json\s*/gi, '').replace(/```\s*/g, '').trim()
    return JSON.parse(cleaned)
}

const executeBookingTool = async (toolName, toolInput, userId) => {
    try {
        switch (toolName) {
            case 'search_doctors':
                return { success: true, doctors: await searchDoctors(toolInput) }
            case 'check_availability':
                return { success: true, ...(await checkDoctorAvailability(toolInput)) }
            case 'book_appointment':
                return { success: true, ...(await bookAppointmentForUser({ userId, ...toolInput })) }
            case 'cancel_appointment':
                return { success: true, ...(await cancelAppointmentForUser({ userId, ...toolInput })) }
            default:
                return { success: false, error: `Unknown tool: ${toolName}` }
        }
    } catch (err) {
        return { success: false, error: err.message || 'Action failed' }
    }
}

const buildBookingSystemPrompt = (appointments) => {
    const appointmentList = appointments.length
        ? appointments.map((a) =>
            `- ID ${a.appointmentId}: ${a.doctorName} (${a.speciality}), ${a.slotDate} at ${a.slotTime}, fee ${a.amount}`
        ).join('\n')
        : 'No active appointments.'

    return `You are MedSlot's booking assistant. Help the patient find a doctor and book, reschedule, or cancel appointments using the tools available.

Always confirm details (doctor name, date, time, fee) with the user in plain language before calling book_appointment.
Be concise and friendly. Never invent doctor names, dates, or availability — always use tools to check real data first.

Slot date format is day_month_year (example: 4_7_2026 for July 4, 2026).
Slot times use 12-hour format (example: 10:00 AM, 02:30 PM).
Doctors work roughly 10:00 AM–9:00 PM with 30-minute slots.

Patient's current active appointments:
${appointmentList}`
}

const getOpenAIClient = () => {
    if (!process.env.OPENAI_API_KEY) {
        throw new AppError('AI service is not configured', 503)
    }
    return new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
}

const recommendSpecialty = asyncHandler(async (req, res) => {
    const client = getOpenAIClient()
    const { symptoms } = req.body

    const completion = await client.chat.completions.create({
        model: 'gpt-4o-mini',
        max_tokens: 300,
        response_format: { type: 'json_object' },
        messages: [
            { role: 'system', content: TRIAGE_SYSTEM_PROMPT },
            { role: 'user', content: symptoms },
        ],
    })

    const rawText = completion.choices[0]?.message?.content ?? ''
    let parsed

    try {
        parsed = parseAiJson(rawText)
    } catch {
        throw new AppError('Unable to process AI response. Please try again.', 502)
    }

    const { specialty, reason, urgency } = parsed

    if (!ALLOWED_SPECIALTIES.includes(specialty)) {
        throw new AppError('AI returned an invalid specialty. Please try again.', 502)
    }

    if (!['routine', 'soon', 'urgent'].includes(urgency)) {
        throw new AppError('AI returned an invalid urgency level. Please try again.', 502)
    }

    res.json({ success: true, specialty, reason, urgency })
})

const chatAssistant = asyncHandler(async (req, res) => {
    const client = getOpenAIClient()
    const { userId, messages } = req.body

    if (!messages?.length) {
        throw new AppError('Messages are required', 400)
    }

    const lastMessage = messages[messages.length - 1]
    if (lastMessage.role !== 'user') {
        throw new AppError('Last message must be from the user', 400)
    }

    const userAppointments = await getUserAppointmentsSummary(userId)
    const systemPrompt = buildBookingSystemPrompt(userAppointments)

    const chatMessages = [
        { role: 'system', content: systemPrompt },
        ...messages.map((msg) => ({ role: msg.role, content: msg.content })),
    ]

    let reply = ''
    let iteration = 0

    while (iteration < MAX_TOOL_ITERATIONS) {
        iteration += 1

        const completion = await client.chat.completions.create({
            model: 'gpt-4o-mini',
            max_tokens: 1024,
            messages: chatMessages,
            tools: BOOKING_TOOLS,
        })

        const assistantMessage = completion.choices[0]?.message

        if (assistantMessage?.tool_calls?.length) {
            chatMessages.push(assistantMessage)

            for (const toolCall of assistantMessage.tool_calls) {
                let toolInput = {}
                try {
                    toolInput = JSON.parse(toolCall.function.arguments || '{}')
                } catch {
                    toolInput = {}
                }

                const result = await executeBookingTool(toolCall.function.name, toolInput, userId)

                chatMessages.push({
                    role: 'tool',
                    tool_call_id: toolCall.id,
                    content: JSON.stringify(result),
                })
            }
            continue
        }

        reply = assistantMessage?.content?.trim() ?? ''
        if (!reply) {
            throw new AppError('Unable to generate a response. Please try again.', 502)
        }
        break
    }

    if (!reply) {
        throw new AppError('Assistant took too many steps. Please try a simpler request.', 502)
    }

    const updatedMessages = [
        ...messages,
        { role: 'assistant', content: reply },
    ]

    res.json({ success: true, reply, updatedMessages })
})

export { recommendSpecialty, chatAssistant }
