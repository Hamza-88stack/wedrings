'use client'

import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'

export default function DietStep({ formData, setFormData }) {
  const dietOptions = [
    'Vegetarian',
    'Non-Vegetarian', 
    'Vegan',
    'Jain',
    'Halal',
    'Kosher',
    'No Preference'
  ]

  const toggleDiet = (diet) => {
    const currentDiet = formData.diet || []
    if (currentDiet.includes(diet)) {
      setFormData(prev => ({
        ...prev,
        diet: currentDiet.filter(d => d !== diet)
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        diet: [...currentDiet, diet]
      }))
    }
  }

  return (
    <div className="space-y-4">
      <div>
        <Label className="text-base font-medium">Diet Preferences</Label>
        <p className="text-sm text-gray-600 mt-1">Select all that apply to you</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {dietOptions.map((diet) => (
          <div key={diet} className="flex items-center space-x-2">
            <Checkbox
              id={diet}
              checked={formData.diet?.includes(diet) || false}
              onCheckedChange={() => toggleDiet(diet)}
            />
            <Label
              htmlFor={diet}
              className="text-sm font-normal cursor-pointer"
            >
              {diet}
            </Label>
          </div>
        ))}
      </div>

      {formData.diet?.length > 0 && (
        <div className="mt-4 p-3 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-700">
            <span className="font-medium">Selected:</span> {formData.diet.join(', ')}
          </p>
        </div>
      )}
    </div>
  )
}
