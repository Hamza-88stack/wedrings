'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'
import { toast } from 'react-hot-toast'
import { supabase } from '../../../../config/supabase'

// Import step components
import EmailPhoneStep from '@/components/profile/EmailPhoneStep'
import BasicInfoStep from '@/components/profile/BasicInfoStep'
import ImageUploadStep from '@/components/profile/ImageUploadStep'
import DietStep from '@/components/profile/DietStep'
import EducationStep from '@/components/profile/EducationStep'
import IncomeWorkStep from '@/components/profile/IncomeWorkStep'
import HobbiesStep from '@/components/profile/HobbiesStep'
import FamilyDetailsStep from '@/components/profile/FamilyDetailsStep'
import PartnerPreferencesStep from '@/components/profile/PartnerPreferencesStep'
import FinalVerifyStep from '@/components/profile/FinalVerifyStep'

const STEPS = {
  EMAIL_PHONE: 0,
  BASIC_INFO: 1,
  UPLOAD_PHOTO: 2,
  DIET: 3,
  EDUCATION: 4,
  INCOME_WORK: 5,
  HOBBIES: 6,
  FAMILY_DETAILS: 7,
  PARTNER_PREFERENCES: 8,
  FINAL_VERIFY: 9
}

export default function CompleteProfile() {
  const { data: session } = useSession()
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(STEPS.EMAIL_PHONE)
  const [loading, setLoading] = useState(false)
  
  const [formData, setFormData] = useState({
    email: session?.user?.email || '',
    phone: '',
    phoneVerified: false,
    firstName: session?.user?.name?.split(' ')[0] || '',
    lastName: session?.user?.name?.split(' ').slice(1).join(' ') || '',
    city: '',
    livesWithFamily: true,
    maritalStatus: 'never_married',
    height: '',
    diet: [],
    education: '',
    collegeName: '',
    anotherCollege: '',
    income: '',
    worksWith: '',
    worksAs: '',
    hobbies: [],
    profileImage: null,
    profileImageFile: null,
    familyDetails: '',
    partnerPreferences: ''
  })

  useEffect(() => {
    if (!session) {
      router.push('/signin')
    }
  }, [session, router])

  const getStepTitle = () => {
    const titles = {
      [STEPS.EMAIL_PHONE]: 'Contact Information',
      [STEPS.BASIC_INFO]: 'Basic Information',
      [STEPS.UPLOAD_PHOTO]: 'Upload Your Photo',
      [STEPS.DIET]: 'Diet Preferences',
      [STEPS.EDUCATION]: 'Education Details',
      [STEPS.INCOME_WORK]: 'Professional Information',
      [STEPS.HOBBIES]: 'Hobbies & Interests',
      [STEPS.FAMILY_DETAILS]: 'Family Details',
      [STEPS.PARTNER_PREFERENCES]: 'Partner Preferences',
      [STEPS.FINAL_VERIFY]: 'Review & Confirm'
    }
    return titles[currentStep]
  }

  const handleNext = () => {
    // Validation for each step
    if (currentStep === STEPS.EMAIL_PHONE) {
      if (!formData.email || !formData.emailVerified || !formData.phone || !formData.phoneVerified) {
        toast.error('Please complete both email and phone verification')
        return
      }
    }
    
    if (currentStep === STEPS.BASIC_INFO) {
      if (!formData.firstName || !formData.lastName || !formData.city || !formData.height) {
        toast.error('Please fill in all required fields')
        return
      }
    }

    if (currentStep === STEPS.EDUCATION) {
      if (!formData.education || !formData.collegeName) {
        toast.error('Please fill in education details')
        return
      }
    }

    if (currentStep === STEPS.INCOME_WORK) {
      if (!formData.income || !formData.worksWith || !formData.worksAs) {
        toast.error('Please fill in professional information')
        return
      }
    }

    setCurrentStep(prev => prev + 1)
  }

  const handleBack = () => {
    setCurrentStep(prev => prev - 1)
  }

  const handleSubmit = async () => {
    try {
      setLoading(true)
      
      const profileData = {
        // Remove manual ID - let database generate UUID
        email: formData.email,
        phone: formData.phone,
        first_name: formData.firstName,
        last_name: formData.lastName,
        city: formData.city,
        lives_with_family: formData.livesWithFamily,
        marital_status: formData.maritalStatus,
        height: formData.height ? parseInt(formData.height) : null,
        diet_preferences: Array.isArray(formData.diet) ? formData.diet.join(',') : '',
        education: formData.education,
        college_name: formData.collegeName,
        another_college: formData.anotherCollege,
        income_range: formData.income,
        works_with: formData.worksWith,
        works_as: formData.worksAs,
        hobbies: Array.isArray(formData.hobbies) ? formData.hobbies.join(',') : '',
        phone_verified: formData.phoneVerified || false,
        profile_completed: true,
        is_active: true,
        is_verified: false,
        is_premium: false,
        about_me: formData.familyDetails || '',
        email_verified: formData.emailVerified || false,
        phone_verified: formData.phoneVerified || false,
      
        // Add missing fields that might be required
        gender: 'other', // Default value
        country: 'Pakistan' // Default as per schema
      }
  
      console.log('Attempting to create profile with data:', profileData)
  
      const { data, error } = await supabase
        .from('profiles')
        .insert(profileData)
        .select()
        .single()
  
      if (error) {
        console.error('Supabase error details:', error)
        throw error
      }
  
      console.log('Profile created successfully:', data)
      toast.success('Profile created successfully!')
      router.push('/dashboard')
    } catch (error) {
      console.error('Error creating profile:', error)
      console.error('Error details:', {
        message: error?.message,
        details: error?.details,
        hint: error?.hint,
        code: error?.code
      })
      toast.error(`Failed to create profile: ${error?.message || 'Unknown error'}`)
    } finally {
      setLoading(false)
    }
  }

  const renderStep = () => {
    switch (currentStep) {
      case STEPS.EMAIL_PHONE:
        return <EmailPhoneStep formData={formData} setFormData={setFormData} onNext={handleNext} />
      case STEPS.BASIC_INFO:
        return <BasicInfoStep formData={formData} setFormData={setFormData} />
      case STEPS.UPLOAD_PHOTO:
        return <ImageUploadStep formData={formData} setFormData={setFormData} />
      case STEPS.DIET:
        return <DietStep formData={formData} setFormData={setFormData} />
      case STEPS.EDUCATION:
        return <EducationStep formData={formData} setFormData={setFormData} />
      case STEPS.INCOME_WORK:
        return <IncomeWorkStep formData={formData} setFormData={setFormData} />
      case STEPS.HOBBIES:
        return <HobbiesStep formData={formData} setFormData={setFormData} />
      case STEPS.FAMILY_DETAILS:
        return <FamilyDetailsStep formData={formData} setFormData={setFormData} />
      case STEPS.PARTNER_PREFERENCES:
        return <PartnerPreferencesStep formData={formData} setFormData={setFormData} />
      case STEPS.FINAL_VERIFY:
        return <FinalVerifyStep formData={formData} />
      default:
        return null
    }
  }

  if (!session) {
    return <div>Loading...</div>
  }

  return (
    <div className="bg-gradient-to-br from-pink-50 via-white to-cyan-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-gray-500 mb-2">
            <span>Step {currentStep + 1} of {Object.keys(STEPS).length}</span>
            <span>{Math.round(((currentStep + 1) / Object.keys(STEPS).length) * 100)}% Complete</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-pink-500 to-cyan-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentStep + 1) / Object.keys(STEPS).length) * 100}%` }}
            />
          </div>
        </div>

        {/* Main Card */}
        <Card className="shadow-xl">
          <CardHeader className="text-center pb-4">
            <CardTitle className="text-xl text-gray-800">{getStepTitle()}</CardTitle>
          </CardHeader>
          <CardContent className="px-8 pb-8">
            {renderStep()}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8">
              {currentStep > STEPS.EMAIL_PHONE && (
                <Button variant="outline" onClick={handleBack} className="flex items-center">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back
                </Button>
              )}
              
              <div className="ml-auto">
                {currentStep < STEPS.FINAL_VERIFY ? (
                  <Button onClick={handleNext} className="bg-cyan-500 hover:bg-cyan-600 px-8">
                    Continue
                  </Button>
                ) : (
                  <Button onClick={handleSubmit} disabled={loading} className="bg-cyan-500 hover:bg-cyan-600 px-8">
                    {loading ? 'Creating...' : 'Create Profile'}
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
