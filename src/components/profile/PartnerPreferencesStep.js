'use client'

import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'

export default function PartnerPreferencesStep({ formData, setFormData }) {
  const ageRanges = Array.from({ length: 40 }, (_, i) => 18 + i)
  const heightRanges = Array.from({ length: 50 }, (_, i) => 150 + i)
  
  const educationLevels = [
    'High School',
    'Diploma',
    'Bachelor\'s Degree',
    'Master\'s Degree',
    'PhD',
    'Professional Degree'
  ]

  const occupationTypes = [
    'Doctor',
    'Engineer',
    'Teacher',
    'Business Person',
    'Government Employee',
    'Private Employee',
    'Self Employed',
    'Any'
  ]

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="preferredMinAge">Minimum Age</Label>
          <Select 
            value={formData.preferredMinAge} 
            onValueChange={(value) => setFormData(prev => ({ ...prev, preferredMinAge: value }))}
          >
            <SelectTrigger className="mt-1">
              <SelectValue placeholder="Min age" />
            </SelectTrigger>
            <SelectContent>
              {ageRanges.map((age) => (
                <SelectItem key={age} value={age.toString()}>
                  {age} years
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="preferredMaxAge">Maximum Age</Label>
          <Select 
            value={formData.preferredMaxAge} 
            onValueChange={(value) => setFormData(prev => ({ ...prev, preferredMaxAge: value }))}
          >
            <SelectTrigger className="mt-1">
              <SelectValue placeholder="Max age" />
            </SelectTrigger>
            <SelectContent>
              {ageRanges.map((age) => (
                <SelectItem key={age} value={age.toString()}>
                  {age} years
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="preferredMinHeight">Minimum Height</Label>
          <Select 
            value={formData.preferredMinHeight} 
            onValueChange={(value) => setFormData(prev => ({ ...prev, preferredMinHeight: value }))}
          >
            <SelectTrigger className="mt-1">
              <SelectValue placeholder="Min height" />
            </SelectTrigger>
            <SelectContent>
              {heightRanges.map((height) => (
                <SelectItem key={height} value={height.toString()}>
                  {height} cm
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="preferredMaxHeight">Maximum Height</Label>
          <Select 
            value={formData.preferredMaxHeight} 
            onValueChange={(value) => setFormData(prev => ({ ...prev, preferredMaxHeight: value }))}
          >
            <SelectTrigger className="mt-1">
              <SelectValue placeholder="Max height" />
            </SelectTrigger>
            <SelectContent>
              {heightRanges.map((height) => (
                <SelectItem key={height} value={height.toString()}>
                  {height} cm
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div>
        <Label htmlFor="preferredEducation">Preferred Education</Label>
        <Select 
          value={formData.preferredEducation} 
          onValueChange={(value) => setFormData(prev => ({ ...prev, preferredEducation: value }))}
        >
          <SelectTrigger className="mt-1">
            <SelectValue placeholder="Select preferred education" />
          </SelectTrigger>
          <SelectContent>
            {educationLevels.map((level) => (
              <SelectItem key={level} value={level}>
                {level}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label htmlFor="preferredOccupation">Preferred Occupation</Label>
        <Select 
          value={formData.preferredOccupation} 
          onValueChange={(value) => setFormData(prev => ({ ...prev, preferredOccupation: value }))}
        >
          <SelectTrigger className="mt-1">
            <SelectValue placeholder="Select preferred occupation" />
          </SelectTrigger>
          <SelectContent>
            {occupationTypes.map((occupation) => (
              <SelectItem key={occupation} value={occupation}>
                {occupation}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label htmlFor="preferredLocation">Preferred Location</Label>
        <Input
          id="preferredLocation"
          value={formData.preferredLocation || ''}
          onChange={(e) => setFormData(prev => ({ ...prev, preferredLocation: e.target.value }))}
          placeholder="Enter preferred location"
          className="mt-1"
        />
      </div>

      <div>
        <Label htmlFor="partnerExpectations">What are you looking for in a partner?</Label>
        <Textarea
          id="partnerExpectations"
          value={formData.partnerExpectations || ''}
          onChange={(e) => setFormData(prev => ({ ...prev, partnerExpectations: e.target.value }))}
          placeholder="Describe your ideal partner and what you're looking for..."
          className="mt-1 min-h-[100px]"
        />
      </div>
    </div>
  )
}
