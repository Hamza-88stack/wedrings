'use client'

import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

export default function FamilyDetailsStep({ formData, setFormData }) {
  const familyTypes = [
    'Nuclear Family',
    'Joint Family',
    'Extended Family'
  ]

  const familyValues = [
    'Traditional',
    'Moderate',
    'Liberal'
  ]

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="fatherOccupation">Father's Occupation</Label>
        <Input
          id="fatherOccupation"
          value={formData.fatherOccupation || ''}
          onChange={(e) => setFormData(prev => ({ ...prev, fatherOccupation: e.target.value }))}
          placeholder="Enter father's occupation"
          className="mt-1"
        />
      </div>

      <div>
        <Label htmlFor="motherOccupation">Mother's Occupation</Label>
        <Input
          id="motherOccupation"
          value={formData.motherOccupation || ''}
          onChange={(e) => setFormData(prev => ({ ...prev, motherOccupation: e.target.value }))}
          placeholder="Enter mother's occupation"
          className="mt-1"
        />
      </div>

      <div>
        <Label htmlFor="siblings">Number of Siblings</Label>
        <Select value={formData.siblings} onValueChange={(value) => setFormData(prev => ({ ...prev, siblings: value }))}>
          <SelectTrigger className="mt-1">
            <SelectValue placeholder="Select number of siblings" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="0">None</SelectItem>
            <SelectItem value="1">1</SelectItem>
            <SelectItem value="2">2</SelectItem>
            <SelectItem value="3">3</SelectItem>
            <SelectItem value="4+">4 or more</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label htmlFor="familyType">Family Type</Label>
        <Select value={formData.familyType} onValueChange={(value) => setFormData(prev => ({ ...prev, familyType: value }))}>
          <SelectTrigger className="mt-1">
            <SelectValue placeholder="Select family type" />
          </SelectTrigger>
          <SelectContent>
            {familyTypes.map((type) => (
              <SelectItem key={type} value={type}>
                {type}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label htmlFor="familyValues">Family Values</Label>
        <Select value={formData.familyValues} onValueChange={(value) => setFormData(prev => ({ ...prev, familyValues: value }))}>
          <SelectTrigger className="mt-1">
            <SelectValue placeholder="Select family values" />
          </SelectTrigger>
          <SelectContent>
            {familyValues.map((value) => (
              <SelectItem key={value} value={value}>
                {value}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label htmlFor="aboutFamily">About Family</Label>
        <Textarea
          id="aboutFamily"
          value={formData.aboutFamily || ''}
          onChange={(e) => setFormData(prev => ({ ...prev, aboutFamily: e.target.value }))}
          placeholder="Tell us about your family..."
          className="mt-1 min-h-[100px]"
        />
      </div>
    </div>
  )
}
