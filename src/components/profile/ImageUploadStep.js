'use client'

import { useState, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Upload, X, Camera, AlertCircle } from 'lucide-react'
import { toast } from 'react-hot-toast'

export default function ImageUploadStep({ formData, setFormData }) {
  const [dragActive, setDragActive] = useState(false)
  const fileInputRef = useRef(null)

  const guidelines = [
    "Upload a clear, recent photo of yourself",
    "Face should be clearly visible and well-lit",
    "No sunglasses or face coverings",
    "Single person photos only",
    "Professional or casual attire preferred",
    "Maximum file size: 5MB",
    "Supported formats: JPG, PNG, JPEG"
  ]

  const handleDrag = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0])
    }
  }

  const handleFileSelect = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0])
    }
  }

  const handleFile = (file) => {
    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast.error('Please upload an image file')
      return
    }

    // Validate file size (5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast.error('File size must be less than 5MB')
      return
    }

    // Create preview URL
    const reader = new FileReader()
    reader.onload = (e) => {
      setFormData(prev => ({
        ...prev,
        profileImage: e.target.result,
        profileImageFile: file
      }))
      toast.success('Photo uploaded successfully!')
    }
    reader.readAsDataURL(file)
  }

  const removeImage = () => {
    setFormData(prev => ({
      ...prev,
      profileImage: null,
      profileImageFile: null
    }))
  }

  const openFileDialog = () => {
    fileInputRef.current?.click()
  }

  return (
    <div className="space-y-6">
      {/* Guidelines */}
      <Card className="border-blue-200 bg-blue-50">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="font-medium text-blue-900 mb-2">Photo Guidelines</h3>
              <ul className="space-y-1 text-sm text-blue-800">
                {guidelines.map((guideline, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="text-blue-600 mt-1">•</span>
                    <span>{guideline}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Upload Area */}
      <div className="space-y-4">
        {!formData.profileImage ? (
          <div
            className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
              dragActive 
                ? 'border-cyan-500 bg-cyan-50' 
                : 'border-gray-300 hover:border-gray-400'
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <div className="space-y-4">
              <div className="mx-auto w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
                <Camera className="h-8 w-8 text-gray-400" />
              </div>
              
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Upload Your Profile Photo
                </h3>
                <p className="text-gray-500 mb-4">
                  Drag and drop your photo here, or click to browse
                </p>
                
                <Button 
                  onClick={openFileDialog}
                  className="bg-cyan-500 hover:bg-cyan-600"
                >
                  <Upload className="h-4 w-4 mr-2" />
                  Choose Photo
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <div className="relative">
            <div className="relative w-full max-w-sm mx-auto">
              <img
                src={formData.profileImage}
                alt="Profile preview"
                className="w-full h-64 object-cover rounded-lg border-2 border-gray-200"
              />
              <Button
                onClick={removeImage}
                size="sm"
                variant="destructive"
                className="absolute top-2 right-2 h-8 w-8 p-0"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="text-center mt-4">
              <p className="text-sm text-green-600 font-medium mb-2">
                ✓ Photo uploaded successfully
              </p>
              <Button 
                onClick={openFileDialog}
                variant="outline"
                size="sm"
              >
                Change Photo
              </Button>
            </div>
          </div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileSelect}
          className="hidden"
        />
      </div>
    </div>
  )
}
