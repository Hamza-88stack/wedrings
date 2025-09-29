'use client'

import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

export default function EducationStep({ formData, setFormData }) {
  const educationLevels = [
    'High School',
    'Diploma',
    'Bachelor\'s Degree',
    'Master\'s Degree',
    'PhD',
    'Professional Degree',
    'Other'
  ]

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="education">Education Level</Label>
        <Select value={formData.education} onValueChange={(value) => setFormData(prev => ({ ...prev, education: value }))}>
          <SelectTrigger className="mt-1">
            <SelectValue placeholder="Select your education level" />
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
        <Label htmlFor="collegeName">College/University Name</Label>
        <Input
          id="collegeName"
          value={formData.collegeName}
          onChange={(e) => setFormData(prev => ({ ...prev, collegeName: e.target.value }))}
          placeholder="Enter your college/university name"
          className="mt-1"
        />
      </div>

      <div>
        <Label htmlFor="anotherCollege">Another College/University (Optional)</Label>
        <Input
          id="anotherCollege"
          value={formData.anotherCollege}
          onChange={(e) => setFormData(prev => ({ ...prev, anotherCollege: e.target.value }))}
          placeholder="Enter another college/university if applicable"
          className="mt-1"
        />
        <p className="text-sm text-gray-500 mt-1">
          Add if you have studied at multiple institutions
        </p>
      </div>
    </div>
  )
}
