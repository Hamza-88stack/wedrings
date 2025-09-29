'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import { Card, CardContent } from '@/components/ui/card'
import ChatWindow from '@/components/chat/ChatWindow'
import { supabase } from '../../../../config/supabase'
import { getProfileByEmail, getOtherParticipantId, getProfileById } from '@/lib/chat'

export default function ChatThreadPage() {
  const params = useParams()
  const router = useRouter()
  const { data: session, status } = useSession()

  const [myProfile, setMyProfile] = useState(null)
  const [match, setMatch] = useState(null)
  const [otherProfile, setOtherProfile] = useState(null)

  useEffect(() => {
    if (status === 'unauthenticated') router.push('/signin')
  }, [status, router])

  useEffect(() => {
    async function init() {
      const matchId = params?.matchId
      if (!matchId || !session?.user?.email) return
      const me = await getProfileByEmail(session.user.email)
      setMyProfile(me)
      const { data: m, error } = await supabase
        .from('matches')
        .select('*')
        .eq('id', matchId)
        .single()
      if (error) return
      setMatch(m)
      const otherId = getOtherParticipantId(m, me?.id)
      if (otherId) {
        const other = await getProfileById(otherId)
        setOtherProfile(other)
      }
    }
    init()
  }, [params?.matchId, session?.user?.email])

  if (!session) return <div className="p-6">Loading...</div>
  if (!match || !myProfile) return <div className="p-6">Loading chat...</div>

  return (
    <div className="max-w-3xl mx-auto p-4">
      <ChatWindow match={match} myProfile={myProfile} otherProfile={otherProfile} />
    </div>
  )
}
