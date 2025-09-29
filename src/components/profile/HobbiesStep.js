'use client'

import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'

export default function HobbiesStep({ formData, setFormData }) {
  const hobbiesOptions = [
    'Reading',
    'Traveling',
    'Cooking',
    'Sports',
    'Music',
    'Dancing',
    'Photography',
    'Gardening',
    'Movies',
    'Gaming',
    'Fitness',
    'Art & Crafts',
    'Writing',
    'Singing',
    'Swimming',
    'Hiking'
  ]

  const toggleHobby = (hobby) => {
    const currentHobbies = formData.hobbies || []
    if (currentHobbies.includes(hobby)) {
      setFormData(prev => ({
        ...prev,
        hobbies: currentHobbies.filter(h => h !== hobby)
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        hobbies: [...currentHobbies, hobby]
      }))
    }
  }

  return (
    <div className="space-y-4">
      <div>
        <Label className="text-base font-medium">Hobbies & Interests</Label>
        <p className="text-sm text-gray-600 mt-1">Select your hobbies and interests</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {hobbiesOptions.map((hobby) => (
          <div key={hobby} className="flex items-center space-x-2">
            <Checkbox
              id={hobby}
              checked={formData.hobbies?.includes(hobby) || false}
              onCheckedChange={() => toggleHobby(hobby)}
            />
            <Label
              htmlFor={hobby}
              className="text-sm font-normal cursor-pointer"
            >
              {hobby}
            </Label>
          </div>
        ))}
      </div>

      {formData.hobbies?.length > 0 && (
        <div className="mt-4 p-3 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-700">
            <span className="font-medium">Selected:</span> {formData.hobbies.join(', ')}
          </p>
        </div>
      )}
    </div>
  )
}
