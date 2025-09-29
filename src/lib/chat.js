import { supabase, TABLES } from '../../config/supabase'

// Get profile by email (from next-auth session)
export async function getProfileByEmail(email) {
  if (!email) return null
  const { data, error } = await supabase
    .from(TABLES.PROFILES)
    .select('*')
    .eq('email', email)
    .single()
  if (error) {
    console.error('getProfileByEmail error', error)
    return null
  }
  return data
}

// Fetch all matches for a profile (where they are profile1 or profile2 and status accepted)
export async function getMatchesForProfile(profileId) {
  if (!profileId) return []
  const { data, error } = await supabase
    .from(TABLES.MATCHES)
    .select('*')
    .or(`profile1_id.eq.${profileId},profile2_id.eq.${profileId}`)
    .order('updated_at', { ascending: false })
  if (error) {
    console.error('getMatchesForProfile error', error)
    return []
  }
  return data || []
}

// Helper to get the other participant id given a match row and current user id
export function getOtherParticipantId(match, myId) {
  if (!match) return null
  return match.profile1_id === myId ? match.profile2_id : match.profile1_id
}

// Fetch profile basic info by id
export async function getProfileById(id) {
  if (!id) return null
  const { data, error } = await supabase
    .from(TABLES.PROFILES)
    .select('id, first_name, last_name, profile_picture_url, city')
    .eq('id', id)
    .single()
  if (error) {
    console.error('getProfileById error', error)
    return null
  }
  return data
}

// Fetch messages for a match
export async function getMessages(matchId, limit = 100) {
  if (!matchId) return []
  const { data, error } = await supabase
    .from(TABLES.MESSAGES)
    .select('*')
    .eq('match_id', matchId)
    .order('created_at', { ascending: true })
    .limit(limit)
  if (error) {
    console.error('getMessages error', error)
    return []
  }
  return data || []
}

// Fetch only new messages since a specific timestamp (optimized for frequent polling)
export async function getNewMessages(matchId, sinceTimestamp, limit = 50) {
  if (!matchId) return []
  const { data, error } = await supabase
    .from(TABLES.MESSAGES)
    .select('*')
    .eq('match_id', matchId)
    .gt('created_at', sinceTimestamp)
    .order('created_at', { ascending: true })
    .limit(limit)
  if (error) {
    console.error('getNewMessages error', error)
    return []
  }
  return data || []
}

// Send a message
export async function sendMessage({ matchId, senderId, receiverId, text }) {
  if (!text?.trim()) return { error: new Error('Empty message') }
  const payload = {
    match_id: matchId,
    sender_id: senderId,
    receiver_id: receiverId,
    message_text: text.trim(),
    is_read: false,
    created_at: new Date().toISOString(),
  }
  const { data, error } = await supabase
    .from(TABLES.MESSAGES)
    .insert(payload)
    .select()
    .single()
  if (error) {
    console.error('sendMessage error', error)
  }
  return { data, error }
}

// Subscribe to realtime message inserts for a match
export function subscribeToMessages(matchId, onInsert) {
  if (!matchId) return () => {}
  
  console.log('Setting up realtime subscription for match:', matchId)
  
  const channel = supabase
    .channel(`messages_match_${matchId}`)
    .on(
      'postgres_changes',
      {
        event: 'INSERT',
        schema: 'public',
        table: TABLES.MESSAGES,
        filter: `match_id=eq.${matchId}`,
      },
      (payload) => {
        console.log('Realtime message received:', payload.new)
        onInsert?.(payload.new)
      }
    )
    .subscribe((status) => {
      console.log('Realtime subscription status:', status)
    })

  return () => {
    try { 
      console.log('Cleaning up realtime subscription')
      supabase.removeChannel(channel) 
    } catch (e) {
      console.log('Channel cleanup error:', e)
    }
  }
}
