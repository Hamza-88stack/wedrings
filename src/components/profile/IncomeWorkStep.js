'use client'

import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

export default function IncomeWorkStep({ formData, setFormData }) {
  const incomeRanges = [
    '0-1L',
    '1-2L',
    '2-3L',
    '3-5L',
    '5-7L',
    '7-10L',
    '10-15L',
    '15-20L',
    '20L+'
  ]

  const workTypes = [
    { value: 'private_company', label: 'Private Company' },
    { value: 'government', label: 'Government' },
    { value: 'business', label: 'Business/Self-Employed' },
    { value: 'not_working', label: 'Not Working' }
  ]

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="income">Annual Income</Label>
        <Select value={formData.income} onValueChange={(value) => setFormData(prev => ({ ...prev, income: value }))}>
          <SelectTrigger className="mt-1">
            <SelectValue placeholder="Select your income range" />
          </SelectTrigger>
          <SelectContent>
            {incomeRanges.map((range) => (
              <SelectItem key={range} value={range}>
                ₹{range}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label htmlFor="worksWith">Works With</Label>
        <Select value={formData.worksWith} onValueChange={(value) => setFormData(prev => ({ ...prev, worksWith: value }))}>
          <SelectTrigger className="mt-1">
            <SelectValue placeholder="Select work type" />
          </SelectTrigger>
          <SelectContent>
            {workTypes.map((type) => (
              <SelectItem key={type.value} value={type.value}>
                {type.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label htmlFor="worksAs">Job Title/Role</Label>
        <Input
          id="worksAs"
          value={formData.worksAs}
          onChange={(e) => setFormData(prev => ({ ...prev, worksAs: e.target.value }))}
          placeholder="Enter your job title or role"
          className="mt-1"
        />
        <p className="text-sm text-gray-500 mt-1">
          e.g., Software Engineer, Doctor, Teacher, Business Owner
        </p>
      </div>
    </div>
  )
}
