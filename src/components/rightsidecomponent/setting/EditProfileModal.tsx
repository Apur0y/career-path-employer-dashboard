"use client"

import { useState, useEffect } from "react"

import {  useUpdateCompanyMutation } from "../../../redux/features/company/companySlice"

import { Company } from "../../../types/AllTypes"
import { toast } from "sonner"


interface EditProfileModalProps {
  isOpen: boolean
  onClose: () => void
  headerInfo: Partial<Company>
  onSave: (updatedInfo: Partial<Company>) => void
}

export default function EditProfileModal({ isOpen, onClose, headerInfo, onSave }: EditProfileModalProps) {
  const [formData, setFormData] = useState<Partial<Company>>(headerInfo)


  const [updateProfile] = useUpdateCompanyMutation()


  useEffect(() => {

    setFormData(headerInfo)
  }, [headerInfo])

  const handleInputChange = (field: keyof Partial<Company>, value: string) => {
    setFormData((prev: any) => ({
      ...prev,
      [field]: value,
    }))

  }

  const handleSave = async () => {
    onSave(formData)
    onClose()

    try {
      const res = await updateProfile({ data: formData })
      if (res && res.data.success) {
        toast.success("Company updated successfully!")
       
      }
    } catch (error) {
      console.log(error)
    }

  }

  const handleCancel = () => {
    setFormData(headerInfo) // Reset to original data
    onClose()
  }


  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/20 bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-lg w-full">
        {/* Modal Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Edit Profile Information</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-4">
          {/* Company Name */}
          <div>
            <label htmlFor="companyName" className="block text-sm font-medium text-gray-700 mb-2">
              Company Name
            </label>
            <input
              id="companyName"
              type="text"
              value={formData.companyName}
              onChange={(e) => handleInputChange("companyName", e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Phone */}
          <div>
            <label htmlFor="phonphoneNumbere" className="block text-sm font-medium text-gray-700 mb-2">
              Phone
            </label>
            <input
              id="phoneNumber"
              type="tel"
              value={formData.phoneNumber}
              onChange={(e) => handleInputChange("phoneNumber", e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange("email", e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Website */}
          <div>
            <label htmlFor="website" className="block text-sm font-medium text-gray-700 mb-2">
              Website
            </label>
            <input
              id="website"
              type="url"
              value={formData.website}
              onChange={(e) => handleInputChange("website", e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-end space-x-4 p-6 border-t border-gray-200">
          <button
            onClick={handleCancel}
            className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-colors"
          >
            Update
          </button>
        </div>
      </div>
    </div>
  )
}
