'use client'

import { useState, useEffect } from 'react'
import { useSession, signOut } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { supabase } from '../../../config/supabase'
import { toast } from 'react-hot-toast'
import { 
  Heart, 
  Search, 
  Filter, 
  MapPin, 
  GraduationCap, 
  Briefcase, 
  Calendar,
  Star,
  MessageCircle,
  Eye,
  X,
  Check,
  Menu,
  Bell,
  Settings,
  User,
  LogOut
} from 'lucide-react'
import Image from 'next/image'

export default function Dashboard() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [profiles, setProfiles] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    ageMin: '',
    ageMax: '',
    city: '',
    religion: '',
    education: '',
    occupation: ''
  })
  const [currentUser, setCurrentUser] = useState(null)
  const [showFilters, setShowFilters] = useState(false)

  useEffect(() => {
    if (status === 'loading') return
    if (!session) {
      router.push('/auth/signin')
      return
    }
    
    fetchCurrentUser()
    fetchProfiles()
  }, [session, status, router])

  const fetchCurrentUser = async () => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('email', session.user.email)
        .single()

      if (error && error.code !== 'PGRST116') {
        console.error('Error fetching user:', error)
        return
      }

      if (!data) {
        router.push('/auth/complete-profile')
        return
      }

      setCurrentUser(data)
    } catch (error) {
      console.error('Error:', error)
    }
  }

  const fetchProfiles = async () => {
    try {
      setLoading(true)
      
      let query = supabase
        .from('profiles')
        .select(`
          *,
          photos (
            photo_url,
            is_primary
          )
        `)
        .eq('is_active', true)
        .neq('email', session.user.email)

      // Apply filters
      if (filters.city) {
        query = query.ilike('city', `%${filters.city}%`)
      }
      if (filters.religion) {
        query = query.ilike('religion', `%${filters.religion}%`)
      }
      if (filters.education) {
        query = query.ilike('education', `%${filters.education}%`)
      }
      if (filters.occupation) {
        query = query.ilike('occupation', `%${filters.occupation}%`)
      }

      const { data, error } = await query.limit(20)

      if (error) throw error

      // Filter by age if specified
      let filteredData = data
      if (filters.ageMin || filters.ageMax) {
        filteredData = data.filter(profile => {
          const age = calculateAge(profile.date_of_birth)
          const minAge = filters.ageMin ? parseInt(filters.ageMin) : 0
          const maxAge = filters.ageMax ? parseInt(filters.ageMax) : 100
          return age >= minAge && age <= maxAge
        })
      }

      setProfiles(filteredData)
    } catch (error) {
      console.error('Error fetching profiles:', error)
      toast.error('Failed to load profiles')
    } finally {
      setLoading(false)
    }
  }

  const calculateAge = (dateOfBirth) => {
    const today = new Date()
    const birthDate = new Date(dateOfBirth)
    let age = today.getFullYear() - birthDate.getFullYear()
    const monthDiff = today.getMonth() - birthDate.getMonth()
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--
    }
    
    return age
  }

  const sendInterest = async (profileId) => {
    try {
      const { error } = await supabase
        .from('interests')  // Change from 'matches' to 'interests'
        .insert({
          profile_id: currentUser.id,        // Change from sender_id
          target_profile_id: profileId,      // Change from receiver_id
          interest_type: 'like'              // Add this field
        })
  
      if (error) throw error
  
      toast.success('Interest sent! 💖 They will be notified!', {
        duration: 2500,
        position: 'top-center',
      })
      
      setProfiles(prev => prev.filter(p => p.id !== profileId))
    } catch (error) {
      console.error('Error sending interest:', error)
      toast.error('Failed to send interest 😞')
    }
  }

  const skipProfile = (profileId) => {
    setProfiles(prev => prev.filter(p => p.id !== profileId))
  }

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }))
  }

  const applyFilters = () => {
    fetchProfiles()
    setShowFilters(false)
  }

  const clearFilters = () => {
    setFilters({
      ageMin: '',
      ageMax: '',
      city: '',
      religion: '',
      education: '',
      occupation: ''
    })
    fetchProfiles()
  }

  const handleSignOut = async () => {
    await signOut({ callbackUrl: '/auth/signin' })
  }

  if (status === 'loading' || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Heart className="h-12 w-12 text-red-500 animate-pulse mx-auto mb-4" />
          <p className="text-gray-600">Finding your perfect matches...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Heart className="h-8 w-8 text-red-500 mr-2" />
              <h1 className="text-2xl font-bold text-gray-900">WedRings</h1>
            </div>
            
            <nav className="hidden md:flex space-x-8">
              <a href="/dashboard" className="text-red-500 font-medium">Matches</a>
              <a href="/messages" className="text-gray-600 hover:text-gray-900">Messages</a>
              <a href="/profile" className="text-gray-600 hover:text-gray-900">My Profile</a>
              <a href="/search" className="text-gray-600 hover:text-gray-900">Search</a>
            </nav>

            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="icon">
                <Bell className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon">
                <Settings className="h-5 w-5" />
              </Button>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
                  <User className="h-4 w-4 text-white" />
                </div>
                <span className="text-sm font-medium">
                  {currentUser?.first_name} {currentUser?.last_name}
                </span>
              </div>
              <Button onClick={handleSignOut} variant="ghost" size="icon">
                <LogOut className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <div className="lg:w-1/4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Filter className="mr-2 h-5 w-5" />
                  Filters
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Age Range</label>
                  <div className="flex space-x-2">
                    <Input
                      type="number"
                      placeholder="Min"
                      value={filters.ageMin}
                      onChange={(e) => handleFilterChange('ageMin', e.target.value)}
                    />
                    <Input
                      type="number"
                      placeholder="Max"
                      value={filters.ageMax}
                      onChange={(e) => handleFilterChange('ageMax', e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">City</label>
                  <Input
                    placeholder="Enter city"
                    value={filters.city}
                    onChange={(e) => handleFilterChange('city', e.target.value)}
                  />
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Religion</label>
                  <Input
                    placeholder="Enter religion"
                    value={filters.religion}
                    onChange={(e) => handleFilterChange('religion', e.target.value)}
                  />
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Education</label>
                  <Input
                    placeholder="Enter education"
                    value={filters.education}
                    onChange={(e) => handleFilterChange('education', e.target.value)}
                  />
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Occupation</label>
                  <Input
                    placeholder="Enter occupation"
                    value={filters.occupation}
                    onChange={(e) => handleFilterChange('occupation', e.target.value)}
                  />
                </div>

                <div className="flex space-x-2">
                  <Button onClick={applyFilters} className="flex-1 bg-red-500 hover:bg-red-600">
                    Apply Filters
                  </Button>
                  <Button onClick={clearFilters} variant="outline" className="flex-1">
                    Clear
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:w-3/4">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Perfect Matches for You
              </h2>
              <p className="text-gray-600">
                {profiles.length} profiles found based on your preferences
              </p>
            </div>

            {profiles.length === 0 ? (
              <Card className="text-center py-12">
                <CardContent>
                  <Heart className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    No matches found
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Try adjusting your filters to see more profiles
                  </p>
                  <Button onClick={clearFilters} className="bg-red-500 hover:bg-red-600">
                    Clear Filters
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-6 md:grid-cols-2">
                {profiles.map((profile) => (
                  <Card key={profile.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="relative">
                      <div className="aspect-[4/3] bg-gray-200 relative">
                        {profile.photos?.[0]?.photo_url ? (
                          <Image
                            src={profile.photos[0].photo_url}
                            alt={`${profile.first_name} ${profile.last_name}`}
                            fill
                            className="object-cover"
                          />
                        ) : (
                          <div className="flex items-center justify-center h-full">
                            <User className="h-16 w-16 text-gray-400" />
                          </div>
                        )}
                        <div className="absolute top-4 right-4">
                          <Badge variant="secondary" className="bg-white/90">
                            {profile.is_premium ? 'Premium' : 'Free'}
                          </Badge>
                        </div>
                      </div>
                    </div>

                    <CardContent className="p-6">
                      <div className="mb-4">
                        <h3 className="text-xl font-semibold text-gray-900">
                          {profile.first_name} {profile.last_name}
                        </h3>
                        <p className="text-gray-600">
                          {calculateAge(profile.date_of_birth)} years, {profile.height}cm
                        </p>
                      </div>

                      <div className="space-y-2 mb-4">
                        <div className="flex items-center text-sm text-gray-600">
                          <MapPin className="h-4 w-4 mr-2" />
                          {profile.city}, {profile.state}
                        </div>
                        <div className="flex items-center text-sm text-gray-600">
                          <GraduationCap className="h-4 w-4 mr-2" />
                          {profile.education}
                        </div>
                        <div className="flex items-center text-sm text-gray-600">
                          <Briefcase className="h-4 w-4 mr-2" />
                          {profile.occupation}
                        </div>
                      </div>

                      <div className="mb-4">
                        <p className="text-sm text-gray-700 line-clamp-3">
                          {profile.about_me}
                        </p>
                      </div>

                      <div className="flex space-x-2">
                        <Button
                          onClick={() => skipProfile(profile.id)}
                          variant="outline"
                          className="flex-1"
                        >
                          <X className="h-4 w-4 mr-2" />
                          Skip
                        </Button>
                        <Button
                          onClick={() => sendInterest(profile.id)}
                          className="flex-1 bg-red-500 hover:bg-red-600"
                        >
                          <Heart className="h-4 w-4 mr-2" />
                          Send Interest
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
