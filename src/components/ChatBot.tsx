import { useState, useRef, useEffect } from 'react'
import { MessageCircle, X, Send, Zap, CheckCircle, AlertCircle } from 'lucide-react'
import { useChat } from '../hooks/useChat'

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false)
  const { messages, isStreaming, sendMessage } = useChat()
  const [input, setInput] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages, isOpen])

  const handleSend = () => {
    const text = input.trim()
    if (!text || isStreaming) return
    sendMessage(text)
    setInput('')
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {/* Chat Panel */}
      {isOpen && (
        <div
          className="w-96 max-w-[calc(100vw-3rem)] bg-[#1e293b] rounded-2xl shadow-2xl border border-[#334155] flex flex-col"
          style={{ height: '520px' }}
        >
          {/* Header */}
          <div className="flex items-center gap-3 px-4 py-3 border-b border-[#334155] flex-shrink-0">
            <div className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center flex-shrink-0">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-white leading-tight">Solar Advisor</p>
              <p className="text-xs text-[#64748b] leading-tight">
                {isStreaming ? 'Thinking…' : 'AI-powered assistant'}
              </p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="ml-auto text-[#64748b] hover:text-white transition-colors flex-shrink-0"
              aria-label="Close chat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3 min-h-0">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[82%] rounded-2xl px-3 py-2 text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-amber-500 text-white rounded-br-sm'
                      : 'bg-[#334155] text-[#e2e8f0] rounded-bl-sm'
                  }`}
                >
                  {/* Typing dots when streaming with empty text */}
                  {msg.isStreaming && msg.text === '' ? (
                    <div className="flex gap-1 items-center py-0.5 px-1">
                      <span
                        className="w-2 h-2 bg-[#64748b] rounded-full animate-bounce"
                        style={{ animationDelay: '0ms' }}
                      />
                      <span
                        className="w-2 h-2 bg-[#64748b] rounded-full animate-bounce"
                        style={{ animationDelay: '150ms' }}
                      />
                      <span
                        className="w-2 h-2 bg-[#64748b] rounded-full animate-bounce"
                        style={{ animationDelay: '300ms' }}
                      />
                    </div>
                  ) : (
                    <span className="whitespace-pre-wrap">{msg.text}</span>
                  )}

                  {/* Action chips */}
                  {msg.actions && msg.actions.length > 0 && (
                    <div className="mt-2 flex flex-col gap-1">
                      {msg.actions.map((action, i) => (
                        <div
                          key={i}
                          className={`flex items-center gap-1.5 text-xs px-2 py-1 rounded-full w-fit ${
                            action.success
                              ? 'bg-green-500/20 text-green-400'
                              : 'bg-red-500/20 text-red-400'
                          }`}
                        >
                          {action.success ? (
                            <CheckCircle className="w-3 h-3 flex-shrink-0" />
                          ) : (
                            <AlertCircle className="w-3 h-3 flex-shrink-0" />
                          )}
                          <span>{action.label}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="px-3 py-3 border-t border-[#334155] flex-shrink-0">
            <form
              onSubmit={(e) => {
                e.preventDefault()
                handleSend()
              }}
              className="flex gap-2"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault()
                    handleSend()
                  }
                }}
                placeholder="Ask about solar…"
                disabled={isStreaming}
                className="flex-1 bg-[#0f172a] text-[#e2e8f0] rounded-xl px-3 py-2 text-sm outline-none border border-[#334155] focus:border-amber-500 placeholder-[#475569] disabled:opacity-50 transition-colors"
                autoComplete="off"
              />
              <button
                type="submit"
                disabled={isStreaming || !input.trim()}
                className="w-9 h-9 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-colors flex-shrink-0"
                aria-label="Send message"
              >
                <Send className="w-4 h-4 text-white" />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen((o) => !o)}
        className={`w-14 h-14 rounded-full shadow-xl flex items-center justify-center transition-all duration-200 ${
          isOpen
            ? 'bg-[#334155] hover:bg-[#475569]'
            : 'bg-amber-500 hover:bg-amber-400 hover:scale-105'
        }`}
        aria-label={isOpen ? 'Close Solar Advisor' : 'Open Solar Advisor'}
      >
        {isOpen ? (
          <X className="w-6 h-6 text-white" />
        ) : (
          <MessageCircle className="w-6 h-6 text-white" />
        )}
      </button>
    </div>
  )
}
