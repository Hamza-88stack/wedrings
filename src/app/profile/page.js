'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { supabase } from '../../../config/supabase'
import { toast } from 'react-hot-toast'
import { 
  Heart, 
  Edit, 
  Save, 
  X, 
  MapPin, 
  GraduationCap, 
  Briefcase, 
  Calendar,
  Phone,
  Mail,
  User,
  Camera,
  Bell,
  Settings,
  LogOut,
  ArrowLeft
} from 'lucide-react'
import Image from 'next/image'

export default function Profile() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(false)
  const [formData, setFormData] = useState({})

  useEffect(() => {
    if (status === 'loading') return
    if (!session) {
      router.push('/auth/signin')
      return
    }
    
    fetchProfile()
  }, [session, status, router])

  const fetchProfile = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('profiles')
        .select(`
          *,
          photos (
            photo_url,
            is_primary
          )
        `)
        .eq('email', session.user.email)
        .single()

      if (error && error.code !== 'PGRST116') {
        console.error('Error fetching profile:', error)
        return
      }

      if (!data) {
        router.push('/auth/complete-profile')
        return
      }

      setProfile(data)
      setFormData(data)
    } catch (error) {
      console.error('Error:', error)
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

  const handleEdit = () => {
    setEditing(true)
    setFormData({ ...profile })
  }

  const handleCancel = () => {
    setEditing(false)
    setFormData({ ...profile })
  }

  const handleSave = async () => {
    try {
      const { error } = await supabase
        .from('profiles')
        .update({
          first_name: formData.first_name,
          last_name: formData.last_name,
          phone: formData.phone,
          city: formData.city,
          state: formData.state,
          country: formData.country,
          occupation: formData.occupation,
          education: formData.education,
          religion: formData.religion,
          caste: formData.caste,
          mother_tongue: formData.mother_tongue,
          about_me: formData.about_me,
          family_details: formData.family_details,
          partner_preferences: formData.partner_preferences,
          height: formData.height,
          marital_status: formData.marital_status
        })
        .eq('id', profile.id)

      if (error) throw error

      setProfile({ ...profile, ...formData })
      setEditing(false)
      toast.success('Profile updated successfully!')
    } catch (error) {
      console.error('Error updating profile:', error)
      toast.error('Failed to update profile')
    }
  }

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  if (status === 'loading' || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Heart className="h-12 w-12 text-red-500 animate-pulse mx-auto mb-4" />
          <p className="text-gray-600">Loading your profile...</p>
        </div>
      </div>
    )
  }

  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <User className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Profile not found</h2>
          <p className="text-gray-600 mb-4">Please complete your profile first</p>
          <Button onClick={() => router.push('/auth/complete-profile')} className="bg-red-500 hover:bg-red-600">
            Complete Profile
          </Button>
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
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={() => router.push('/dashboard')}
                className="mr-2"
              >
                <ArrowLeft className="h-5 w-5" />
              </Button>
              <Heart className="h-8 w-8 text-red-500 mr-2" />
              <h1 className="text-2xl font-bold text-gray-900">WedRings</h1>
            </div>
            
            <nav className="hidden md:flex space-x-8">
              <a href="/dashboard" className="text-gray-600 hover:text-gray-900">Matches</a>
              <a href="/messages" className="text-gray-600 hover:text-gray-900">Messages</a>
              <a href="/profile" className="text-red-500 font-medium">My Profile</a>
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
                  {profile.first_name} {profile.last_name}
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Header */}
        <Card className="mb-8">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row items-center md:items-start space-y-6 md:space-y-0 md:space-x-8">
              <div className="relative">
                <div className="w-32 h-32 bg-gray-200 rounded-full overflow-hidden">
                  {profile.photos?.[0]?.photo_url ? (
                    <Image
                      src={profile.photos[0].photo_url}
                      alt={`${profile.first_name} ${profile.last_name}`}
                      width={128}
                      height={128}
                      className="object-cover w-full h-full"
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full">
                      <User className="h-16 w-16 text-gray-400" />
                    </div>
                  )}
                </div>
                <Button
                  size="icon"
                  className="absolute bottom-0 right-0 rounded-full bg-red-500 hover:bg-red-600"
                >
                  <Camera className="h-4 w-4" />
                </Button>
              </div>

              <div className="flex-1 text-center md:text-left">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900">
                      {profile.first_name} {profile.last_name}
                    </h1>
                    <p className="text-lg text-gray-600">
                      {calculateAge(profile.date_of_birth)} years old • {profile.height}cm
                    </p>
                  </div>
                  <div className="mt-4 md:mt-0">
                    {!editing ? (
                      <Button onClick={handleEdit} className="bg-red-500 hover:bg-red-600">
                        <Edit className="h-4 w-4 mr-2" />
                        Edit Profile
                      </Button>
                    ) : (
                      <div className="flex space-x-2">
                        <Button onClick={handleSave} className="bg-green-500 hover:bg-green-600">
                          <Save className="h-4 w-4 mr-2" />
                          Save
                        </Button>
                        <Button onClick={handleCancel} variant="outline">
                          <X className="h-4 w-4 mr-2" />
                          Cancel
                        </Button>
                      </div>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div className="flex items-center">
                    <MapPin className="h-4 w-4 mr-2 text-gray-400" />
                    <span>{profile.city}, {profile.state}</span>
                  </div>
                  <div className="flex items-center">
                    <Briefcase className="h-4 w-4 mr-2 text-gray-400" />
                    <span>{profile.occupation}</span>
                  </div>
                  <div className="flex items-center">
                    <GraduationCap className="h-4 w-4 mr-2 text-gray-400" />
                    <span>{profile.education}</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Personal Information */}
          <Card>
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {editing ? (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName">First Name</Label>
                      <Input
                        id="firstName"
                        value={formData.first_name || ''}
                        onChange={(e) => handleInputChange('first_name', e.target.value)}
                      />
                    </div>
                    <div>
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input
                        id="lastName"
                        value={formData.last_name || ''}
                        onChange={(e) => handleInputChange('last_name', e.target.value)}
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      value={formData.phone || ''}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="city">City</Label>
                      <Input
                        id="city"
                        value={formData.city || ''}
                        onChange={(e) => handleInputChange('city', e.target.value)}
                      />
                    </div>
                    <div>
                      <Label htmlFor="state">State</Label>
                      <Input
                        id="state"
                        value={formData.state || ''}
                        onChange={(e) => handleInputChange('state', e.target.value)}
                      />
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex items-center">
                    <Mail className="h-4 w-4 mr-3 text-gray-400" />
                    <span>{profile.email}</span>
                  </div>
                  <div className="flex items-center">
                    <Phone className="h-4 w-4 mr-3 text-gray-400" />
                    <span>{profile.phone || 'Not provided'}</span>
                  </div>
                  <div className="flex items-center">
                    <MapPin className="h-4 w-4 mr-3 text-gray-400" />
                    <span>{profile.city}, {profile.state}, {profile.country}</span>
                  </div>
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-3 text-gray-400" />
                    <span>Born on {new Date(profile.date_of_birth).toLocaleDateString()}</span>
                  </div>
                  <div>
                    <span className="font-medium">Height:</span> {profile.height}cm
                  </div>
                  <div>
                    <span className="font-medium">Marital Status:</span> {profile.marital_status?.replace('_', ' ')}
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          {/* Professional & Educational Information */}
          <Card>
            <CardHeader>
              <CardTitle>Professional & Education</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {editing ? (
                <>
                  <div>
                    <Label htmlFor="occupation">Occupation</Label>
                    <Input
                      id="occupation"
                      value={formData.occupation || ''}
                      onChange={(e) => handleInputChange('occupation', e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="education">Education</Label>
                    <Input
                      id="education"
                      value={formData.education || ''}
                      onChange={(e) => handleInputChange('education', e.target.value)}
                    />
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <span className="font-medium">Occupation:</span> {profile.occupation}
                  </div>
                  <div>
                    <span className="font-medium">Education:</span> {profile.education}
                  </div>
                  <div>
                    <span className="font-medium">Religion:</span> {profile.religion}
                  </div>
                  <div>
                    <span className="font-medium">Caste:</span> {profile.caste || 'Not specified'}
                  </div>
                  <div>
                    <span className="font-medium">Mother Tongue:</span> {profile.mother_tongue}
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          {/* About Me */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>About Me</CardTitle>
            </CardHeader>
            <CardContent>
              {editing ? (
                <Textarea
                  value={formData.about_me || ''}
                  onChange={(e) => handleInputChange('about_me', e.target.value)}
                  rows={4}
                  placeholder="Tell us about yourself..."
                />
              ) : (
                <p className="text-gray-700 leading-relaxed">
                  {profile.about_me || 'No description provided yet.'}
                </p>
              )}
            </CardContent>
          </Card>

          {/* Family Details */}
          <Card>
            <CardHeader>
              <CardTitle>Family Details</CardTitle>
            </CardHeader>
            <CardContent>
              {editing ? (
                <Textarea
                  value={formData.family_details || ''}
                  onChange={(e) => handleInputChange('family_details', e.target.value)}
                  rows={3}
                  placeholder="Tell us about your family..."
                />
              ) : (
                <p className="text-gray-700 leading-relaxed">
                  {profile.family_details || 'No family details provided yet.'}
                </p>
              )}
            </CardContent>
          </Card>

          {/* Partner Preferences */}
          <Card>
            <CardHeader>
              <CardTitle>Partner Preferences</CardTitle>
            </CardHeader>
            <CardContent>
              {editing ? (
                <Textarea
                  value={formData.partner_preferences || ''}
                  onChange={(e) => handleInputChange('partner_preferences', e.target.value)}
                  rows={3}
                  placeholder="Describe your ideal partner..."
                />
              ) : (
                <p className="text-gray-700 leading-relaxed">
                  {profile.partner_preferences || 'No partner preferences specified yet.'}
                </p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Account Status */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Account Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Badge variant={profile.is_premium ? "default" : "secondary"}>
                  {profile.is_premium ? 'Premium Member' : 'Free Member'}
                </Badge>
                <Badge variant={profile.is_active ? "default" : "destructive"}>
                  {profile.is_active ? 'Active' : 'Inactive'}
                </Badge>
                <Badge variant={profile.is_verified ? "default" : "secondary"}>
                  {profile.is_verified ? 'Verified' : 'Unverified'}
                </Badge>
              </div>
              {!profile.is_premium && (
                <Button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600">
                  Upgrade to Premium
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
