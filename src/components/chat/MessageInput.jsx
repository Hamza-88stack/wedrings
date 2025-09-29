"use client"

import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export default function MessageInput({ onSend, disabled }) {
  const [text, setText] = useState('')

  const doSend = async () => {
    const t = text.trim()
    if (!t) return
    await onSend?.(t)
    setText('')
  }

  return (
    <div className="border-t p-3 flex items-center gap-2 bg-background">
      <Input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type a message..."
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            doSend()
          }
        }}
        disabled={disabled}
      />
      <Button onClick={doSend} disabled={disabled || !text.trim()} className="bg-cyan-500 hover:bg-cyan-600">
        Send
      </Button>
    </div>
  )
}
