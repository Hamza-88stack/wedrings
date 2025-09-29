'use client'

import { useState } from 'react'
import { signIn, useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Heart, Mail, Lock, User, Phone } from 'lucide-react'
import Image from 'next/image'

export default function LandingPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [showSignUp, setShowSignUp] = useState(false)
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    phone: ''
  })

  // Redirect if already authenticated
  if (status === 'authenticated') {
    router.push('/dashboard')
    return null
  }

  const handleGoogleSignIn = async () => {
    await signIn('google', { callbackUrl: '/dashboard' })
  }

  const handleEmailSignUp = async (e) => {
    e.preventDefault()
    // For now, redirect to complete profile after email signup
    // You can implement email/password registration here
    router.push('/auth/complete-profile')
  }

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-red-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Heart className="h-8 w-8 text-red-500 mr-2" />
              <h1 className="text-2xl font-bold text-gray-900">WedRings</h1>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#about" className="text-gray-600 hover:text-gray-900">About Us</a>
              <a href="#features" className="text-gray-600 hover:text-gray-900">Features</a>
              <a href="#success" className="text-gray-600 hover:text-gray-900">Success Stories</a>
              <a href="#contact" className="text-gray-600 hover:text-gray-900">Contact</a>
            </nav>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" onClick={() => router.push('/auth/signin')}>
                Sign In
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Hero Content */}
          <div className="space-y-8">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
                Find Your Perfect
                <span className="text-red-500 block">Life Partner</span>
              </h1>
              <p className="text-xl text-gray-600 mt-6">
                Join millions of people finding love and happiness through WedRings. 
                Your journey to a beautiful marriage starts here.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold text-red-500">2M+</div>
                <div className="text-sm text-gray-600">Happy Couples</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-red-500">50M+</div>
                <div className="text-sm text-gray-600">Registered Users</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-red-500">100+</div>
                <div className="text-sm text-gray-600">Countries</div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">Why Choose WedRings?</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center">
                  <Heart className="h-4 w-4 text-red-500 mr-2" />
                  Verified profiles with genuine people
                </li>
                <li className="flex items-center">
                  <Heart className="h-4 w-4 text-red-500 mr-2" />
                  Advanced matching algorithm
                </li>
                <li className="flex items-center">
                  <Heart className="h-4 w-4 text-red-500 mr-2" />
                  Privacy and security guaranteed
                </li>
                <li className="flex items-center">
                  <Heart className="h-4 w-4 text-red-500 mr-2" />
                  24/7 customer support
                </li>
              </ul>
            </div>
          </div>

          {/* Right Side - Authentication Card */}
          <div className="flex justify-center">
            <Card className="w-full max-w-md shadow-xl">
              <CardHeader className="text-center pb-4">
                <CardTitle className="text-2xl font-bold text-gray-900">
                  {showSignUp ? 'Create Your Profile' : 'Join WedRings Today'}
                </CardTitle>
                <p className="text-gray-600">
                  {showSignUp ? 'Fill in your details to get started' : 'Find your perfect match in minutes'}
                </p>
              </CardHeader>
              <CardContent className="space-y-4">
                {!showSignUp ? (
                  <>
                    {/* Google Sign Up */}
                    <Button 
                      onClick={handleGoogleSignIn}
                      className="w-full bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 flex items-center justify-center space-x-3 py-3"
                    >
                      <svg className="w-5 h-5" viewBox="0 0 24 24">
                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                      </svg>
                      <span>Continue with Google</span>
                    </Button>

                    <div className="relative">
                      <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-gray-300" />
                      </div>
                      <div className="relative flex justify-center text-sm">
                        <span className="px-2 bg-white text-gray-500">OR</span>
                      </div>
                    </div>

                    {/* Email Sign Up Button */}
                    <Button 
                      onClick={() => setShowSignUp(true)}
                      className="w-full bg-red-500 hover:bg-red-600 text-white py-3"
                    >
                      <Mail className="w-4 h-4 mr-2" />
                      Sign up with Email
                    </Button>

                    <p className="text-xs text-gray-500 text-center">
                      By signing up, you agree to our{' '}
                      <a href="#" className="text-red-500 hover:underline">Terms of Service</a>{' '}
                      and{' '}
                      <a href="#" className="text-red-500 hover:underline">Privacy Policy</a>
                    </p>

                    <div className="text-center">
                      <span className="text-sm text-gray-600">Already have an account? </span>
                      <Button 
                        variant="link" 
                        className="text-red-500 hover:text-red-600 p-0"
                        onClick={() => router.push('/auth/signin')}
                      >
                        Sign In
                      </Button>
                    </div>
                  </>
                ) : (
                  <>
                    {/* Email Sign Up Form */}
                    <form onSubmit={handleEmailSignUp} className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="firstName">First Name</Label>
                          <Input
                            id="firstName"
                            type="text"
                            required
                            value={formData.firstName}
                            onChange={(e) => handleInputChange('firstName', e.target.value)}
                            className="mt-1"
                          />
                        </div>
                        <div>
                          <Label htmlFor="lastName">Last Name</Label>
                          <Input
                            id="lastName"
                            type="text"
                            required
                            value={formData.lastName}
                            onChange={(e) => handleInputChange('lastName', e.target.value)}
                            className="mt-1"
                          />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="email">Email Address</Label>
                        <Input
                          id="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => handleInputChange('email', e.target.value)}
                          className="mt-1"
                        />
                      </div>

                      <div>
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input
                          id="phone"
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => handleInputChange('phone', e.target.value)}
                          className="mt-1"
                        />
                      </div>

                      <div>
                        <Label htmlFor="password">Password</Label>
                        <Input
                          id="password"
                          type="password"
                          required
                          value={formData.password}
                          onChange={(e) => handleInputChange('password', e.target.value)}
                          className="mt-1"
                        />
                      </div>

                      <Button type="submit" className="w-full bg-red-500 hover:bg-red-600 py-3">
                        Create Account
                      </Button>
                    </form>

                    <div className="text-center">
                      <Button 
                        variant="link" 
                        className="text-gray-600 hover:text-gray-800 p-0"
                        onClick={() => setShowSignUp(false)}
                      >
                        ← Back to sign up options
                      </Button>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <section id="features" className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Why Millions Choose WedRings</h2>
            <p className="text-gray-600 mt-4">Experience the difference with our premium matrimonial platform</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-red-500" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Verified Profiles</h3>
              <p className="text-gray-600">All profiles are manually verified for authenticity and safety</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <User className="h-8 w-8 text-red-500" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Smart Matching</h3>
              <p className="text-gray-600">Advanced algorithm finds compatible matches based on your preferences</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Lock className="h-8 w-8 text-red-500" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Privacy First</h3>
              <p className="text-gray-600">Your privacy is our priority with secure messaging and data protection</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
