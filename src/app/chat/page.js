'use client'

import { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { getProfileByEmail, getMatchesForProfile, getOtherParticipantId, getProfileById } from '@/lib/chat'
import { supabase } from '../../../config/supabase'
import { Heart, MessageCircle, User } from 'lucide-react'

export default function ChatListPage() {
    const { data: session, status } = useSession()
    const router = useRouter()
    const [myProfile, setMyProfile] = useState(null)
    const [matches, setMatches] = useState([])
    const [allProfiles, setAllProfiles] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        if (status === 'unauthenticated') router.push('/signin')
    }, [status, router])

    useEffect(() => {
        async function load() {
            if (!session?.user?.email) return
            setLoading(true)

            const me = await getProfileByEmail(session.user.email)
            setMyProfile(me)

            if (!me?.id) return

            // Load matches
            const matchData = await getMatchesForProfile(me.id)
            const enrichedMatches = await Promise.all(
                matchData.map(async (m) => {
                    const otherId = getOtherParticipantId(m, me.id)
                    const other = await getProfileById(otherId)
                    return { match: m, other }
                })
            )
            setMatches(enrichedMatches)

            // Load all profiles for browsing
            console.log('Loading profiles for user:', me.id)
            const { data: profiles, error } = await supabase
                .from('profiles')
                .select('id, first_name, last_name')
                .neq('id', me.id)
                .eq('is_active', true)
                .limit(20)

            console.log('Profiles loaded:', profiles)
            console.log('Profile loading error:', error)

            setAllProfiles(profiles || [])

            setLoading(false)
        }
        load()
    }, [session?.user?.email])

    const startConversation = async (profileId) => {
        if (!myProfile?.id) return

        try {
            // Create a match to enable chatting
            const { data, error } = await supabase
                .from('matches')
                .insert({
                    profile1_id: myProfile.id < profileId ? myProfile.id : profileId,
                    profile2_id: myProfile.id < profileId ? profileId : myProfile.id,
                    status: 'accepted',
                    initiated_by: myProfile.id
                })
                .select()
                .single()

            if (error && error.code !== '23505') { // Ignore duplicate key error
                throw error
            }

            // Navigate to chat
            const matchId = data?.id || `${Math.min(myProfile.id, profileId)}-${Math.max(myProfile.id, profileId)}`
            router.push(`/chat/${matchId}`)
        } catch (error) {
            console.error('Error starting conversation:', error)
        }
    }

    if (!session) return <div className="p-6">Loading...</div>

    return (
        <div className="max-w-4xl mx-auto p-4">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <MessageCircle className="h-5 w-5" />
                        Messages & Connections
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <Tabs defaultValue="chats" className="w-full">
                        <TabsList className="grid w-full grid-cols-2">
                            <TabsTrigger value="chats">My Chats ({matches.length})</TabsTrigger>
                            <TabsTrigger value="browse">Browse Profiles</TabsTrigger>
                        </TabsList>

                        <TabsContent value="chats" className="mt-4">
                            <div className="divide-y">
                                {matches.map(({ match, other }) => (
                                    <Link
                                        key={match.id}
                                        href={`/chat/${match.id}`}
                                        className="block py-3 hover:bg-accent rounded px-2 transition-colors"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                                                <User className="h-5 w-5 text-gray-500" />
                                            </div>
                                            <div className="flex-1">
                                                <div className="font-medium">
                                                    {other ? `${other.first_name} ${other.last_name || ''}` : 'Unknown'}
                                                </div>
                                                <div className="text-xs text-muted-foreground">
                                                    {other?.city && `${other.city} • `}Tap to chat
                                                </div>
                                            </div>
                                            <MessageCircle className="h-4 w-4 text-gray-400" />
                                        </div>
                                    </Link>
                                ))}
                                {matches.length === 0 && (
                                    <div className="py-8 text-center text-muted-foreground">
                                        <MessageCircle className="h-12 w-12 mx-auto mb-2 text-gray-300" />
                                        <p>No chats yet. Browse profiles to start conversations!</p>
                                    </div>
                                )}
                            </div>
                        </TabsContent>

                        <TabsContent value="browse" className="mt-4">
                            <div className="grid gap-4 md:grid-cols-2">
                                {allProfiles.map((profile) => (
                                    <Card key={profile.id} className="hover:shadow-md transition-shadow">
                                        <CardContent className="p-4">
                                            <div className="flex items-start gap-3">
                                                <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                                                    <User className="h-6 w-6 text-gray-500" />
                                                </div>
                                                <div className="flex-1">
                                                    <h3 className="font-medium">
                                                        {profile.first_name} {profile.last_name}
                                                    </h3>
                                                    {profile.city && (
                                                        <p className="text-sm text-gray-600">{profile.city}</p>
                                                    )}
                                                    {profile.about_me && (
                                                        <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                                                            {profile.about_me}
                                                        </p>
                                                    )}
                                                    <Button
                                                        onClick={() => startConversation(profile.id)}
                                                        size="sm"
                                                        className="mt-2 bg-cyan-500 hover:bg-cyan-600"
                                                    >
                                                        <MessageCircle className="h-3 w-3 mr-1" />
                                                        Start Chat
                                                    </Button>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                ))}
                                {allProfiles.length === 0 && !loading && (
                                    <div className="col-span-2 py-8 text-center text-muted-foreground">
                                        <User className="h-12 w-12 mx-auto mb-2 text-gray-300" />
                                        <p>No profiles available to browse.</p>
                                    </div>
                                )}
                            </div>
                        </TabsContent>
                    </Tabs>
                </CardContent>
            </Card>
        </div>
    )
}