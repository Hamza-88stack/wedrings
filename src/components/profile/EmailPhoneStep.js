'use client'

import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { toast } from 'react-hot-toast'
import { sendEmailOTP, generateOTP, isValidEmail } from '@/lib/emailService'
import { sendWhatsAppOTP, formatWhatsAppNumber, isValidWhatsAppNumber } from '@/lib/whatsappService'
export default function EmailPhoneStep({ formData, setFormData, onNext }) {
  const [otpSent, setOtpSent] = useState(false)
  const [otp, setOtp] = useState('')
  const [generatedOtp, setGeneratedOtp] = useState('')
  const [loading, setLoading] = useState(false)
// Email OTP states
const [emailOtpSent, setEmailOtpSent] = useState(false)
const [emailOtp, setEmailOtp] = useState('')
const [generatedEmailOtp, setGeneratedEmailOtp] = useState('')
const [emailLoading, setEmailLoading] = useState(false)
const [emailVerified, setEmailVerified] = useState(false)
const sendWhatsAppOtpCode = async () => {
  if (!formData.phone || !isValidWhatsAppNumber(formData.phone)) {
    toast.error('Please enter a valid WhatsApp number')
    return
  }

  setLoading(true)
  try {
    const newOtp = generateOTP()
    setGeneratedOtp(newOtp)
    
    const formattedNumber = formatWhatsAppNumber(formData.phone)
    const result = await sendWhatsAppOTP(formattedNumber, newOtp)
    
    if (result.success) {
      toast.success(`WhatsApp OTP sent to ${formData.phone}`)
      // For demo - shows OTP in console/toast
      setTimeout(() => {
        toast.success(`Demo WhatsApp OTP: ${newOtp}`, { duration: 10000 })
      }, 1000)
      setOtpSent(true)
    } else {
      throw new Error(result.error || 'Failed to send WhatsApp OTP')
    }
  } catch (error) {
    console.error('WhatsApp OTP error:', error)
    toast.error('Failed to send WhatsApp OTP')
  } finally {
    setLoading(false)
  }
}

  const verifyOtp = () => {
    if (otp === generatedOtp) {
      toast.success('Phone number verified!')
      setFormData(prev => ({ ...prev, phoneVerified: true }))
      onNext()
    } else {
      toast.error('Invalid OTP. Please try again.')
    }
  }

  const handlePhoneChange = (e) => {
    const phone = e.target.value.replace(/\D/g, '')
    setFormData(prev => ({ ...prev, phone }))
    if (otpSent) {
      setOtpSent(false)
      setOtp('')
      setGeneratedOtp('')
    }
  }

  const sendEmailOtpCode = async () => {
    if (!formData.email || !isValidEmail(formData.email)) {
      toast.error('Please enter a valid email address')
      return
    }
  
    setEmailLoading(true)
    try {
      const newOtp = generateOTP()
      setGeneratedEmailOtp(newOtp)
      
      const result = await sendEmailOTP(formData.email, newOtp)
      
      if (result.success) {
        toast.success(`OTP sent to ${formData.email}`)
        // For demo - shows OTP in console/toast
        setTimeout(() => {
          toast.success(`Demo OTP: ${newOtp}`, { duration: 10000 })
        }, 1000)
        setEmailOtpSent(true)
      } else {
        throw new Error(result.error || 'Failed to send email OTP')
      }
    } catch (error) {
      toast.error('Failed to send email OTP')
    } finally {
      setEmailLoading(false)
    }
  }
  
  const verifyEmailOtp = () => {
    if (emailOtp === generatedEmailOtp) {
      toast.success('Email verified successfully!')
      setEmailVerified(true)
      setFormData(prev => ({ ...prev, emailVerified: true }))
    } else {
      toast.error('Invalid email OTP. Please try again.')
    }
  }
  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="border rounded-lg p-4 bg-gray-50">
          <h3 className="font-medium text-gray-800 mb-4">📧 Email Verification</h3>

          <div>
            <Label htmlFor="email">Email Address</Label>
            <div className="flex gap-2 mt-1">
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                placeholder="Enter your email"
                className="flex-1"
                disabled={emailVerified}
              />
              <Button
                onClick={sendEmailOtpCode}
                disabled={emailLoading || !formData.email || emailVerified}
                variant="outline"
              >
                {emailLoading ? 'Sending...' : emailVerified ? 'Verified' : 'Send OTP'}
              </Button>
            </div>
          </div>

          {emailOtpSent && !emailVerified && (
            <div className="mt-4">
              <Label htmlFor="emailOtp">Enter Email OTP</Label>
              <div className="flex gap-2 mt-1">
                <Input
                  id="emailOtp"
                  type="text"
                  value={emailOtp}
                  onChange={(e) => setEmailOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="Enter 6-digit OTP"
                  className="flex-1"
                  maxLength={6}
                />
                <Button
                  onClick={verifyEmailOtp}
                  disabled={emailOtp.length !== 6}
                  className="bg-blue-500 hover:bg-blue-600"
                >
                  Verify
                </Button>
              </div>
            </div>
          )}

          {emailVerified && (
            <div className="p-3 bg-green-50 border border-green-200 rounded-lg mt-4">
              <p className="text-green-700 text-sm">✓ Email verified successfully</p>
            </div>
          )}
        </div>

        {/* <div className="border rounded-lg p-4 bg-gray-50">
  <h3 className="font-medium text-gray-800 mb-4">📱 WhatsApp Verification</h3>
  
  <div>
    <Label htmlFor="phone">WhatsApp Number</Label>
    <div className="flex gap-2 mt-1">
      <Input
        id="phone"
        type="tel"
        value={formData.phone}
        onChange={handlePhoneChange}
        placeholder="Enter your WhatsApp number (e.g., 03001234567)"
        className="flex-1"
        disabled={formData.phoneVerified}
      />
      <Button
        onClick={sendWhatsAppOtpCode}
        disabled={loading || !formData.phone || !isValidWhatsAppNumber(formData.phone) || formData.phoneVerified}
        variant="outline"
        className="whitespace-nowrap"
      >
        {loading ? 'Sending...' : formData.phoneVerified ? 'Verified' : 'Send WhatsApp OTP'}
      </Button>
    </div>
    <p className="text-xs text-gray-500 mt-1">
      We'll send a verification code to your WhatsApp
    </p>
  </div>

  {otpSent && !formData.phoneVerified && (
    <div className="mt-4">
      <Label htmlFor="otp">Enter WhatsApp OTP</Label>
      <div className="flex gap-2 mt-1">
        <Input
          id="otp"
          type="text"
          value={otp}
          onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
          placeholder="Enter 6-digit OTP from WhatsApp"
          className="flex-1"
          maxLength={6}
        />
        <Button
          onClick={verifyOtp}
          disabled={otp.length !== 6}
          className="bg-green-500 hover:bg-green-600"
        >
          Verify
        </Button>
      </div>
      <p className="text-sm text-gray-500 mt-1">
        Check your WhatsApp for the verification code
      </p>
    </div>
  )}

  {formData.phoneVerified && (
    <div className="p-3 bg-green-50 border border-green-200 rounded-lg mt-4">
      <p className="text-green-700 text-sm">✅ WhatsApp number verified successfully</p>
    </div>
  )}
</div>

        {otpSent && (
          <div>
            <Label htmlFor="otp">Enter OTP</Label>
            <div className="flex gap-2 mt-1">
              <Input
                id="otp"
                type="text"
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                placeholder="Enter 6-digit OTP"
                className="flex-1"
                maxLength={6}
              />
              <Button
                onClick={verifyOtp}
                disabled={otp.length !== 6}
                className="bg-green-500 hover:bg-green-600"
              >
                Verify
              </Button>
            </div>
            <p className="text-sm text-gray-500 mt-1">
              OTP sent to {formData.phone}
            </p>
          </div>
        )} */}
      </div>

      {formData.phoneVerified && (
        <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-green-700 text-sm">✓ Phone number verified successfully</p>
        </div>
      )}
    </div>
  )
}
