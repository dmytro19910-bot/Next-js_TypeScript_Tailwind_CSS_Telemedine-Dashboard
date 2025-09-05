'use client'

import React, { useState } from 'react'
import { 
  UserIcon,
  PhoneIcon,
  MapPinIcon,
  CalendarIcon,
  HeartIcon,
  PencilIcon,
  CheckIcon,
  XMarkIcon
} from '@heroicons/react/24/outline'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Badge } from '@/components/ui/Badge'
import { formatDate } from '@/lib/utils'

const mockUser = {
  id: 'pat_123',
  name: 'Rounak Dey',
  phone: '7676767676',
  dob: '2003-01-16',
  sex: 'male' as const,
  address: {
    village: 'Siswan',
    block: 'Nabha',
    district: 'Patiala'
  },
  emergencyContact: '9898989898',
  languages: ['Bengali', 'Hindi', 'English'],
  avatar: undefined,
  createdAt: '2025-01-15T10:00:00+05:30'
}

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    name: mockUser.name,
    phone: mockUser.phone,
    emergencyContact: mockUser.emergencyContact,
    village: mockUser.address.village,
    block: mockUser.address.block,
    district: mockUser.address.district
  })

  const handleSave = () => {
    console.log('Saving profile:', formData)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setFormData({
      name: mockUser.name,
      phone: mockUser.phone,
      emergencyContact: mockUser.emergencyContact,
      village: mockUser.address.village,
      block: mockUser.address.block,
      district: mockUser.address.district
    })
    setIsEditing(false)
  }

  const calculateAge = (dob: string) => {
    const today = new Date()
    const birthDate = new Date(dob)
    let age = today.getFullYear() - birthDate.getFullYear()
    const monthDiff = today.getMonth() - birthDate.getMonth()
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--
    }
    return age
  }

  return (
    <div className="space-y-6">
      {}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Profile</h1>
          <p className="text-gray-600">Manage your personal information</p>
        </div>
        {!isEditing ? (
          <Button onClick={() => setIsEditing(true)}>
            <PencilIcon className="h-4 w-4 mr-2" />
            Edit Profile
          </Button>
        ) : (
          <div className="flex space-x-2">
            <Button onClick={handleSave}>
              <CheckIcon className="h-4 w-4 mr-2" />
              Save
            </Button>
            <Button variant="outline" onClick={handleCancel}>
              <XMarkIcon className="h-4 w-4 mr-2" />
              Cancel
            </Button>
          </div>
        )}
      </div>

      {}
      <Card>
        <CardHeader>
          <CardTitle>Personal Information</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-start space-x-6">
            {}
            <div className="h-20 w-20 rounded-full bg-emerald-100 flex items-center justify-center">
              <UserIcon className="h-10 w-10 text-emerald-600" />
            </div>
            
            {}
            <div className="flex-1 space-y-4">
              {isEditing ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Full Name"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  />
                  <Input
                    label="Phone Number"
                    value={formData.phone}
                    onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                  />
                  <Input
                    label="Emergency Contact"
                    value={formData.emergencyContact}
                    onChange={(e) => setFormData(prev => ({ ...prev, emergencyContact: e.target.value }))}
                  />
                  <div className="grid grid-cols-3 gap-2">
                    <Input
                      label="Village"
                      value={formData.village}
                      onChange={(e) => setFormData(prev => ({ ...prev, village: e.target.value }))}
                    />
                    <Input
                      label="Block"
                      value={formData.block}
                      onChange={(e) => setFormData(prev => ({ ...prev, block: e.target.value }))}
                    />
                    <Input
                      label="District"
                      value={formData.district}
                      onChange={(e) => setFormData(prev => ({ ...prev, district: e.target.value }))}
                    />
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div>
                    <h3 className="text-lg font-medium text-gray-900">{mockUser.name}</h3>
                    <p className="text-sm text-gray-500">Patient ID: {mockUser.id}</p>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <PhoneIcon className="h-5 w-5 text-gray-400" />
                        <div>
                          <p className="text-sm font-medium text-gray-700">Phone</p>
                          <p className="text-sm text-gray-900">{mockUser.phone}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-3">
                        <CalendarIcon className="h-5 w-5 text-gray-400" />
                        <div>
                          <p className="text-sm font-medium text-gray-700">Date of Birth</p>
                          <p className="text-sm text-gray-900">
                            {formatDate(mockUser.dob)} ({calculateAge(mockUser.dob)} years)
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-3">
                        <HeartIcon className="h-5 w-5 text-gray-400" />
                        <div>
                          <p className="text-sm font-medium text-gray-700">Gender</p>
                          <p className="text-sm text-gray-900 capitalize">{mockUser.sex}</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <MapPinIcon className="h-5 w-5 text-gray-400" />
                        <div>
                          <p className="text-sm font-medium text-gray-700">Address</p>
                          <p className="text-sm text-gray-900">
                            {mockUser.address.village}, {mockUser.address.block}, {mockUser.address.district}
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-3">
                        <PhoneIcon className="h-5 w-5 text-gray-400" />
                        <div>
                          <p className="text-sm font-medium text-gray-700">Emergency Contact</p>
                          <p className="text-sm text-gray-900">{mockUser.emergencyContact}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start space-x-3">
                        <UserIcon className="h-5 w-5 text-gray-400" />
                        <div>
                          <p className="text-sm font-medium text-gray-700">Languages</p>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {mockUser.languages.map((lang) => (
                              <Badge key={lang} variant="default" size="sm">
                                {lang}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {}
      <Card>
        <CardHeader>
          <CardTitle>Account Information</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-700">Account Created</span>
              <span className="text-sm text-gray-900">{formatDate(mockUser.createdAt)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-700">Account Status</span>
              <Badge variant="success">Active</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-700">Data Sync</span>
              <Badge variant="success">Up to date</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {}
      <Card>
        <CardHeader>
          <CardTitle>Privacy & Consent</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-900">Data Sharing Consent</p>
                <p className="text-sm text-gray-500">Allow sharing health data with doctors</p>
              </div>
              <Badge variant="success">Granted</Badge>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-900">Telemedicine Consent</p>
                <p className="text-sm text-gray-500">Consent for remote consultations</p>
              </div>
              <Badge variant="success">Granted</Badge>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-900">Records Access</p>
                <p className="text-sm text-gray-500">Allow access to medical history</p>
              </div>
              <Badge variant="success">Granted</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {}
      <Card className="border-red-200 bg-red-50">
        <CardHeader>
          <CardTitle className="text-red-800">Emergency Information</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <p className="text-sm text-red-700">
              <span className="font-medium">Emergency Contact:</span> {mockUser.emergencyContact}
            </p>
            <p className="text-sm text-red-700">
              <span className="font-medium">Nabha Civil Hospital:</span> 01763-222222
            </p>
            <p className="text-sm text-red-700">
              <span className="font-medium">Punjab Health Helpline:</span> 104
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}