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
import { useLanguage } from '@/contexts/LanguageContext'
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
  const { t } = useLanguage()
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
          <h1 className="text-2xl font-semibold text-gray-900">{t('profile.title')}</h1>
          <p className="text-gray-600">{t('profile.subtitle')}</p>
        </div>
        {!isEditing ? (
          <Button onClick={() => setIsEditing(true)}>
            <PencilIcon className="h-4 w-4 mr-2" />
            {t('profile.edit')}
          </Button>
        ) : (
          <div className="flex space-x-2">
            <Button onClick={handleSave}>
              <CheckIcon className="h-4 w-4 mr-2" />
              {t('profile.save')}
            </Button>
            <Button variant="outline" onClick={handleCancel}>
              <XMarkIcon className="h-4 w-4 mr-2" />
              {t('profile.cancel')}
            </Button>
          </div>
        )}
      </div>

      {}
      <Card>
        <CardHeader>
          <CardTitle>{t('profile.personalInfo')}</CardTitle>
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
                    label={t('profile.fullName')}
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  />
                  <Input
                    label={t('profile.phone')}
                    value={formData.phone}
                    onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                  />
                  <Input
                    label={t('profile.emergencyContact')}
                    value={formData.emergencyContact}
                    onChange={(e) => setFormData(prev => ({ ...prev, emergencyContact: e.target.value }))}
                  />
                  <div className="grid grid-cols-3 gap-2">
                    <Input
                      label={t('profile.village')}
                      value={formData.village}
                      onChange={(e) => setFormData(prev => ({ ...prev, village: e.target.value }))}
                    />
                    <Input
                      label={t('profile.block')}
                      value={formData.block}
                      onChange={(e) => setFormData(prev => ({ ...prev, block: e.target.value }))}
                    />
                    <Input
                      label={t('profile.district')}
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
                          <p className="text-sm font-medium text-gray-700">{t('profile.phone')}</p>
                          <p className="text-sm text-gray-900">{mockUser.phone}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-3">
                        <CalendarIcon className="h-5 w-5 text-gray-400" />
                        <div>
                          <p className="text-sm font-medium text-gray-700">{t('profile.dob')}</p>
                          <p className="text-sm text-gray-900">
                            {formatDate(mockUser.dob)} ({calculateAge(mockUser.dob)} {t('profile.years')})
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-3">
                        <HeartIcon className="h-5 w-5 text-gray-400" />
                        <div>
                          <p className="text-sm font-medium text-gray-700">{t('profile.gender')}</p>
                          <p className="text-sm text-gray-900">{t(`profile.${mockUser.sex}`)}</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <MapPinIcon className="h-5 w-5 text-gray-400" />
                        <div>
                          <p className="text-sm font-medium text-gray-700">{t('profile.address')}</p>
                          <p className="text-sm text-gray-900">
                            {mockUser.address.village}, {mockUser.address.block}, {mockUser.address.district}
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-3">
                        <PhoneIcon className="h-5 w-5 text-gray-400" />
                        <div>
                          <p className="text-sm font-medium text-gray-700">{t('profile.emergencyContact')}</p>
                          <p className="text-sm text-gray-900">{mockUser.emergencyContact}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start space-x-3">
                        <UserIcon className="h-5 w-5 text-gray-400" />
                        <div>
                          <p className="text-sm font-medium text-gray-700">{t('profile.languages')}</p>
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
          <CardTitle>{t('profile.accountInfo')}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-700">{t('profile.accountCreated')}</span>
              <span className="text-sm text-gray-900">{formatDate(mockUser.createdAt)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-700">{t('profile.accountStatus')}</span>
              <Badge variant="success">{t('profile.active')}</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-700">{t('profile.dataSync')}</span>
              <Badge variant="success">{t('profile.upToDate')}</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {}
      <Card>
        <CardHeader>
          <CardTitle>{t('profile.privacyConsent')}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-900">{t('profile.dataSharingConsent')}</p>
                <p className="text-sm text-gray-500">{t('profile.dataSharing')}</p>
              </div>
              <Badge variant="success">{t('profile.granted')}</Badge>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-900">{t('profile.telemedicineConsent')}</p>
                <p className="text-sm text-gray-500">{t('profile.telemedicine')}</p>
              </div>
              <Badge variant="success">{t('profile.granted')}</Badge>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-900">{t('profile.recordsAccess')}</p>
                <p className="text-sm text-gray-500">{t('profile.recordsAccessDesc')}</p>
              </div>
              <Badge variant="success">{t('profile.granted')}</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {}
      <Card className="border-red-200 bg-red-50">
        <CardHeader>
          <CardTitle className="text-red-800">{t('profile.emergencyInfo')}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <p className="text-sm text-red-700">
              <span className="font-medium">{t('profile.emergencyContact')}:</span> {mockUser.emergencyContact}
            </p>
            <p className="text-sm text-red-700">
              <span className="font-medium">{t('profile.hospitalPhone')}:</span> 01763-222222
            </p>
            <p className="text-sm text-red-700">
              <span className="font-medium">{t('profile.healthHelpline')}:</span> 104
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}