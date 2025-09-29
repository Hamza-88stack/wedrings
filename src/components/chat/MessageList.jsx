"use client"

import React, { useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'

export default function MessageList({ messages = [], currentUserId }) {
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-background">
      {messages.map((m) => {
        const mine = m.sender_id === currentUserId
        const isSending = m.sending
        
        return (
          <div key={m.id} className={cn('flex', mine ? 'justify-end' : 'justify-start')}>
            <div
              className={cn(
                'max-w-[75%] rounded-lg px-3 py-2 text-sm shadow transition-opacity',
                mine ? 'bg-cyan-500 text-white' : 'bg-gray-100 text-gray-900',
                isSending && 'opacity-60'
              )}
            >
              <div className="whitespace-pre-wrap break-words">{m.message_text}</div>
              <div className={cn('mt-1 text-[10px] flex items-center justify-between', mine ? 'text-white/80' : 'text-gray-500')}>
                <span>
                  {new Date(m.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
                {mine && (
                  <span className="ml-2">
                    {isSending ? '⏳' : m.is_read ? '✓✓' : '✓'}
                  </span>
                )}
              </div>
            </div>
          </div>
        )
      })}
      <div ref={bottomRef} />
    </div>
  )
}
