"use client"

import React, { useEffect, useState, useCallback, useRef } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import MessageList from './MessageList'
import MessageInput from './MessageInput'
import { getMessages, sendMessage, subscribeToMessages } from '@/lib/chat'

export default function ChatWindow({ match, myProfile, otherProfile }) {
  const matchId = match?.id
  const myId = myProfile?.id
  const otherId = otherProfile?.id

  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(true)
  const [isOnline, setIsOnline] = useState(true)
  const intervalRef = useRef(null)
  const lastMessageIdRef = useRef(null)

  useEffect(() => {
    let unsub = () => {}
    
    async function init() {
      if (!matchId) return
      
      console.log('Initializing chat for match:', matchId)
      setLoading(true)
      
      try {
        const initial = await getMessages(matchId)
        console.log('Loaded initial messages:', initial.length)
        setMessages(initial)
        
        if (initial.length > 0) {
          lastMessageIdRef.current = initial[initial.length - 1].id
        }
        
        unsub = subscribeToMessages(matchId, (newMsg) => {
          console.log('Received new message via realtime:', newMsg)
          setMessages((prev) => {
            if (prev.some(msg => msg.id === newMsg.id)) {
              return prev
            }
            return [...prev, newMsg]
          })
          lastMessageIdRef.current = newMsg.id
        })
        
        setIsOnline(true)
      } catch (error) {
        console.error('Error loading messages:', error)
        setIsOnline(false)
      } finally {
        setLoading(false)
      }
    }
    
    init()
    return () => unsub()
  }, [matchId])

  useEffect(() => {
    if (!matchId || isOnline) return

    console.log('Setting up polling fallback')
    intervalRef.current = setInterval(async () => {
      try {
        const latestMessages = await getMessages(matchId)
        const newMessages = latestMessages.filter(msg => 
          !messages.some(existingMsg => existingMsg.id === msg.id)
        )
        
        if (newMessages.length > 0) {
          console.log('Found new messages via polling:', newMessages.length)
          setMessages(prev => [...prev, ...newMessages])
        }
      } catch (error) {
        console.error('Polling error:', error)
      }
    }, 2000) // Poll every 2 seconds

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [matchId, isOnline, messages])

  const handleSend = useCallback(async (text) => {
    if (!matchId || !myId || !otherId) return
    
    const tempMessage = {
      id: `temp_${Date.now()}`,
      match_id: matchId,
      sender_id: myId,
      receiver_id: otherId,
      message_text: text,
      created_at: new Date().toISOString(),
      is_read: false,
      sending: true
    }
    
    setMessages(prev => [...prev, tempMessage])
    
    try {
      const result = await sendMessage({ matchId, senderId: myId, receiverId: otherId, text })
      
      if (result.data) {
        setMessages(prev => prev.map(msg => 
          msg.id === tempMessage.id ? { ...result.data, sending: false } : msg
        ))
      } else {
        setMessages(prev => prev.filter(msg => msg.id !== tempMessage.id))
      }
    } catch (error) {
      console.error('Error sending message:', error)
      setMessages(prev => prev.filter(msg => msg.id !== tempMessage.id))
    }
  }, [matchId, myId, otherId])

  const refreshMessages = useCallback(async () => {
    if (!matchId) return
    
    try {
      const fresh = await getMessages(matchId)
      setMessages(fresh)
      console.log('Messages refreshed manually')
    } catch (error) {
      console.error('Error refreshing messages:', error)
    }
  }, [matchId])

  return (
    <Card className="h-[75vh] flex flex-col">
      <CardHeader className="border-b">
        <CardTitle className="text-base flex items-center justify-between">
          <span>
            {otherProfile ? `${otherProfile.first_name} ${otherProfile.last_name || ''}` : 'Chat'}
          </span>
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${isOnline ? 'bg-green-500' : 'bg-yellow-500'}`} 
                 title={isOnline ? 'Real-time connected' : 'Using polling'} />
            <button 
              onClick={refreshMessages}
              className="text-xs text-gray-500 hover:text-gray-700"
              title="Refresh messages"
            >
              ↻
            </button>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0 flex-1 flex flex-col">
        <MessageList messages={messages} currentUserId={myId} />
        <MessageInput               onClick={refreshMessages}
 onSend={handleSend} disabled={loading} />
      </CardContent>
    </Card>
  )
}
