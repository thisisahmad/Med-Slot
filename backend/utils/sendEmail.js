import { Resend } from 'resend'

const FROM_EMAIL = process.env.RESEND_FROM_EMAIL || 'MedSlot <onboarding@resend.dev>'

const formatSlotDate = (slotDate) => {
    const [day, month, year] = slotDate.split('_')
    const months = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
    return `${day} ${months[Number(month)]} ${year}`
}

const baseTemplate = (title, body) => `
<!DOCTYPE html>
<html>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 560px; margin: 0 auto; padding: 24px;">
  <div style="background: #0F766E; color: white; padding: 16px 20px; border-radius: 8px 8px 0 0;">
    <h1 style="margin: 0; font-size: 20px;">MedSlot</h1>
  </div>
  <div style="border: 1px solid #e5e7eb; border-top: none; padding: 24px; border-radius: 0 0 8px 8px;">
    <h2 style="margin-top: 0; color: #0F766E;">${title}</h2>
    ${body}
    <p style="margin-top: 24px; font-size: 13px; color: #6b7280;">This is an automated message from MedSlot. Please do not reply.</p>
  </div>
</body>
</html>`

const sendEmail = async ({ to, subject, html }) => {
    if (!process.env.RESEND_API_KEY || !to) return

    try {
        const resend = new Resend(process.env.RESEND_API_KEY)
        await resend.emails.send({ from: FROM_EMAIL, to, subject, html })
    } catch (err) {
        console.error('Email send failed:', err.message)
    }
}

export const sendAppointmentBookedEmail = async ({ userEmail, userName, doctorName, slotDate, slotTime, amount, currency }) => {
    const html = baseTemplate(
        'Appointment Confirmed',
        `<p>Hi ${userName || 'there'},</p>
        <p>Your appointment has been booked successfully.</p>
        <ul style="padding-left: 20px;">
          <li><strong>Doctor:</strong> ${doctorName}</li>
          <li><strong>Date:</strong> ${formatSlotDate(slotDate)}</li>
          <li><strong>Time:</strong> ${slotTime}</li>
          <li><strong>Fee:</strong> ${currency || 'PKR'} ${amount}</li>
        </ul>
        <p>Visit <strong>My Appointments</strong> in MedSlot to manage your booking.</p>`
    )

    await sendEmail({ to: userEmail, subject: 'Appointment Confirmed — MedSlot', html })
}

export const sendAppointmentCancelledEmail = async ({ userEmail, userName, doctorName, slotDate, slotTime }) => {
    const html = baseTemplate(
        'Appointment Cancelled',
        `<p>Hi ${userName || 'there'},</p>
        <p>Your appointment has been cancelled.</p>
        <ul style="padding-left: 20px;">
          <li><strong>Doctor:</strong> ${doctorName}</li>
          <li><strong>Date:</strong> ${formatSlotDate(slotDate)}</li>
          <li><strong>Time:</strong> ${slotTime}</li>
        </ul>
        <p>You can book a new appointment anytime on MedSlot.</p>`
    )

    await sendEmail({ to: userEmail, subject: 'Appointment Cancelled — MedSlot', html })
}

export const sendAppointmentCompletedEmail = async ({ userEmail, userName, doctorName, slotDate, slotTime }) => {
    const html = baseTemplate(
        'Appointment Completed',
        `<p>Hi ${userName || 'there'},</p>
        <p>Your appointment with <strong>${doctorName}</strong> on ${formatSlotDate(slotDate)} at ${slotTime} has been marked as completed.</p>
        <p>We hope your visit went well! You can leave a review from <strong>My Appointments</strong>.</p>`
    )

    await sendEmail({ to: userEmail, subject: 'Appointment Completed — MedSlot', html })
}

export default sendEmail
