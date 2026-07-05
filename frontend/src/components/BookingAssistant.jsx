import React, { useContext, useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import axios from 'axios'
import { toast } from 'react-toastify'
import { AppContext } from '../context/AppContext'

const WELCOME_MESSAGE = {
  role: 'assistant',
  content: "Hi! I'm your MedSot booking assistant. I can help you find a doctor, check availability, book appointments, or cancel existing ones. What would you like to do?",
}

const BookingAssistant = () => {
  const { token, backendUrl } = useContext(AppContext)
  const [open, setOpen] = useState(false)
  const [history, setHistory] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)

  const displayedMessages = history.length === 0 ? [WELCOME_MESSAGE] : history

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [history, loading, open])

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 200)
    }
  }, [open])

  if (!token) return null

  const handleSend = async (e) => {
    e.preventDefault()
    const text = input.trim()
    if (!text || loading) return

    const outgoing = [...history, { role: 'user', content: text }]
    setHistory(outgoing)
    setInput('')
    setLoading(true)

    try {
      const { data } = await axios.post(
        `${backendUrl}/api/user/ai-chat`,
        { messages: outgoing },
        { headers: { token } }
      )

      if (data.success) {
        setHistory(data.updatedMessages)
      } else {
        toast.error(data.message)
        setHistory(outgoing.slice(0, -1))
        setInput(text)
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message)
      setHistory(outgoing.slice(0, -1))
      setInput(text)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <motion.button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-accent text-void shadow-glow-accent hover:bg-accent-bright transition-colors"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label={open ? 'Close booking assistant' : 'Open booking assistant'}
      >
        {open ? (
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
        )}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-6 z-50 flex w-[min(100vw-2rem,380px)] flex-col overflow-hidden rounded-2xl glass border border-white/10 shadow-glass-hover"
          >
            <div className="bg-accent/20 border-b border-accent/20 px-4 py-3">
              <h3 className="font-semibold text-neutral-100">MedSot Assistant</h3>
              <p className="text-xs text-neutral-400">Find doctors & manage appointments</p>
            </div>

            <div className="flex h-80 flex-col gap-3 overflow-y-auto p-4 bg-void/80">
              {displayedMessages.map((msg, index) => (
                <div
                  key={`${msg.role}-${index}`}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm leading-relaxed ${
                      msg.role === 'user'
                        ? 'rounded-br-md bg-accent text-void'
                        : 'rounded-bl-md glass text-neutral-200'
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex justify-start">
                  <div className="flex items-center gap-1 glass rounded-2xl rounded-bl-md px-4 py-3">
                    <span className="h-2 w-2 animate-bounce rounded-full bg-accent/60 [animation-delay:-0.3s]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-accent/60 [animation-delay:-0.15s]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-accent/60" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <form onSubmit={handleSend} className="border-t border-white/[0.06] p-3 bg-surface-elevated/80">
              <div className="flex gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about doctors or appointments..."
                  disabled={loading}
                  className="input-field flex-1 !py-2 text-sm"
                />
                <button
                  type="submit"
                  disabled={loading || !input.trim()}
                  className="btn-primary !px-4 !py-2 text-sm disabled:opacity-50"
                >
                  Send
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default BookingAssistant
