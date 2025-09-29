'use client'

import { useState, useEffect } from 'react'
import { signIn, getSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { setupRecaptcha, sendOTP, verifyOTP, formatPhoneNumber, isTestPhoneNumber, getTestOTP } from '@/lib/firebase'
import { toast } from 'react-hot-toast'
import { Heart, Phone, Mail } from 'lucide-react'
import OtpInput from 'react-otp-input'

export default function SignIn() {
  const [phoneNumber, setPhoneNumber] = useState('')
  const [otp, setOtp] = useState('')
  const [showOtpInput, setShowOtpInput] = useState(false)
  const [loading, setLoading] = useState(false)
  const [confirmationResult, setConfirmationResult] = useState(null)
  const [recaptchaVerifier, setRecaptchaVerifier] = useState(null)
  const router = useRouter()

  useEffect(() => {
    // Initialize reCAPTCHA
    if (typeof window !== 'undefined') {
      const verifier = setupRecaptcha('recaptcha-container')
      setRecaptchaVerifier(verifier)
    }
  }, [])

  const handleGoogleSignIn = async () => {
    try {
      setLoading(true)
      const result = await signIn('google', { 
        callbackUrl: '/dashboard',
        redirect: false 
      })
      
      if (result?.error) {
        toast.error('Failed to sign in with Google')
      } else {
        const session = await getSession()
        if (session?.user?.needsProfileCreation) {
          router.push('/auth/complete-profile')
        } else {
          router.push('/dashboard')
        }
      }
    } catch (error) {
      toast.error('Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  const handleSendOtp = async () => {
    if (!phoneNumber || phoneNumber.length < 10) {
      toast.error('Please enter a valid phone number')
      return
    }

    try {
      setLoading(true)
      const formattedPhone = formatPhoneNumber(phoneNumber)
      
      // Check if it's a test phone number
      if (isTestPhoneNumber(formattedPhone)) {
        // For test numbers, skip Firebase and simulate OTP sending
        setConfirmationResult({ 
          confirm: async (otp) => {
            const testOTP = getTestOTP(formattedPhone)
            if (otp === testOTP) {
              return { user: { phoneNumber: formattedPhone } }
            } else {
              throw new Error('Invalid OTP')
            }
          }
        })
        setShowOtpInput(true)
        toast.success(`OTP sent to test number! Use: ${getTestOTP(formattedPhone)}`)
        return
      }
      
      // For real numbers, use Firebase (requires Blaze plan)
      const confirmation = await sendOTP(formattedPhone, recaptchaVerifier)
      setConfirmationResult(confirmation)
      setShowOtpInput(true)
      toast.success('OTP sent successfully!')
    } catch (error) {
      if (error.code === 'auth/billing-not-enabled') {
        toast.error('Phone authentication requires Firebase Blaze plan. Use test numbers: +923090010001, +919876543210, +923001234567')
      } else {
        toast.error('Failed to send OTP. Please try again.')
      }
      console.error('OTP send error:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleVerifyOtp = async () => {
    if (!otp || otp.length !== 6) {
      toast.error('Please enter a valid 6-digit OTP')
      return
    }

    try {
      setLoading(true)
      await confirmationResult.confirm(otp)
      
      // Sign in with phone credentials
      const result = await signIn('phone', {
        phone: phoneNumber,
        otp: otp,
        redirect: false
      })

      if (result?.error) {
        toast.error('Invalid OTP or phone number not registered')
      } else {
        router.push('/dashboard')
      }
    } catch (error) {
      toast.error('Invalid OTP. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-red-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo and Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <Heart className="h-8 w-8 text-red-500 mr-2" />
            <h1 className="text-3xl font-bold text-gray-900">WedRings</h1>
          </div>
          <p className="text-gray-600">Find your perfect life partner</p>
        </div>

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="text-2xl text-center">Welcome Back</CardTitle>
            <CardDescription className="text-center">
              Sign in to your account to continue your journey
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="google" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="google">Google</TabsTrigger>
                <TabsTrigger value="phone">Phone</TabsTrigger>
              </TabsList>
              
              <TabsContent value="google" className="space-y-4">
                <Button
                  onClick={handleGoogleSignIn}
                  disabled={loading}
                  className="w-full bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
                >
                  <Mail className="mr-2 h-4 w-4" />
                  {loading ? 'Signing in...' : 'Continue with Google'}
                </Button>
              </TabsContent>
              
              <TabsContent value="phone" className="space-y-4">
                {!showOtpInput ? (
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="Enter your phone number"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        className="mt-1"
                      />
                    </div>
                    <Button
                      onClick={handleSendOtp}
                      disabled={loading}
                      className="w-full bg-red-500 hover:bg-red-600"
                    >
                      <Phone className="mr-2 h-4 w-4" />
                      {loading ? 'Sending OTP...' : 'Send OTP'}
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div>
                      <Label>Enter OTP sent to {phoneNumber}</Label>
                      <div className="mt-2">
                        <OtpInput
                          value={otp}
                          onChange={setOtp}
                          numInputs={6}
                          separator={<span className="mx-1">-</span>}
                          inputStyle={{
                            width: '40px',
                            height: '40px',
                            margin: '0 2px',
                            fontSize: '16px',
                            borderRadius: '4px',
                            border: '1px solid #d1d5db',
                            textAlign: 'center'
                          }}
                        />
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <Button
                        onClick={() => {
                          setShowOtpInput(false)
                          setOtp('')
                        }}
                        variant="outline"
                        className="flex-1"
                      >
                        Back
                      </Button>
                      <Button
                        onClick={handleVerifyOtp}
                        disabled={loading}
                        className="flex-1 bg-red-500 hover:bg-red-600"
                      >
                        {loading ? 'Verifying...' : 'Verify OTP'}
                      </Button>
                    </div>
                  </div>
                )}
              </TabsContent>
            </Tabs>

            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                Don't have an account?{' '}
                <a href="/auth/signup" className="text-red-500 hover:text-red-600 font-medium">
                  Sign up here
                </a>
              </p>
            </div>
          </CardContent>
        </Card>

        {/* reCAPTCHA container */}
        <div id="recaptcha-container"></div>
      </div>
    </div>
  )
}
