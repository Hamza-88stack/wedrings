'use client'

import { Card, CardContent } from '@/components/ui/card'
import { CheckCircle, User, Phone, Mail, MapPin, GraduationCap, Briefcase, Heart } from 'lucide-react'

export default function FinalVerifyStep({ formData }) {
  const sections = [
    {
      title: 'Contact Information',
      icon: <Mail className="h-5 w-5" />,
      items: [
        { label: 'Email', value: formData.email },
        { label: 'Phone', value: formData.phone, verified: formData.phoneVerified }
      ]
    },
    {
      title: 'Basic Information',
      icon: <User className="h-5 w-5" />,
      items: [
        { label: 'Name', value: `${formData.firstName} ${formData.lastName}` },
        { label: 'City', value: formData.city },
        { label: 'Lives with Family', value: formData.livesWithFamily ? 'Yes' : 'No' },
        { label: 'Marital Status', value: formData.maritalStatus },
        { label: 'Height', value: `${formData.height} cm` }
      ]
    },
    {
      title: 'Education & Work',
      icon: <GraduationCap className="h-5 w-5" />,
      items: [
        { label: 'Education', value: formData.education },
        { label: 'College', value: formData.collegeName },
        { label: 'Income', value: `₹${formData.income}` },
        { label: 'Works With', value: formData.worksWith },
        { label: 'Job Title', value: formData.worksAs }
      ]
    },
    {
      title: 'Preferences',
      icon: <Heart className="h-5 w-5" />,
      items: [
        { label: 'Diet', value: formData.diet?.join(', ') || 'Not specified' },
        { label: 'Hobbies', value: formData.hobbies?.join(', ') || 'Not specified' }
      ]
    }
  ]

  return (
    <div className="space-y-6">
      <div className="text-center">
        <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          Review Your Profile
        </h3>
        <p className="text-gray-600">
          Please review all information before creating your profile
        </p>
      </div>

      {formData.profileImage && (
        <div className="text-center">
          <img
            src={formData.profileImage}
            alt="Profile"
            className="w-24 h-24 rounded-full mx-auto object-cover border-4 border-gray-200"
          />
          <p className="text-sm text-green-600 mt-2">✓ Profile photo uploaded</p>
        </div>
      )}

      <div className="space-y-4">
        {sections.map((section, index) => (
          <Card key={index} className="border-gray-200">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-3">
                {section.icon}
                <h4 className="font-medium text-gray-900">{section.title}</h4>
              </div>
              
              <div className="space-y-2">
                {section.items.map((item, itemIndex) => (
                  <div key={itemIndex} className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">{item.label}:</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-gray-900">
                        {item.value || 'Not provided'}
                      </span>
                      {item.verified && (
                        <CheckCircle className="h-4 w-4 text-green-500" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-sm text-blue-800">
          <span className="font-medium">Note:</span> You can edit your profile information 
          anytime after creating your account from the profile settings.
        </p>
      </div>
    </div>
  )
}
