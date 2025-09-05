'use client'

import React from 'react'
import { 
  CalendarIcon, 
  ClockIcon, 
  HeartIcon, 
  BuildingStorefrontIcon,
  PhoneIcon,
  ChatBubbleLeftEllipsisIcon,
  ExclamationTriangleIcon 
} from '@heroicons/react/24/outline'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { formatDateTime } from '@/lib/utils'
import { useLanguage } from '@/contexts/LanguageContext'

const mockAppointments = [
  {
    id: '1',
    doctorName: 'Dr. Shreya Biswas',
    scheduledAt: '2025-09-06T10:00:00+05:30',
    status: 'confirmed' as const,
    type: 'video'
  },
  {
    id: '2', 
    doctorName: 'Dr. Shrestha Biswas',
    scheduledAt: '2025-09-08T14:30:00+05:30',
    status: 'requested' as const,
    type: 'audio'
  }
]

const mockStats = {
  totalAppointments: 12,
  completedConsultations: 8,
  pendingReports: 2,
  nearbyPharmacies: 5
}

export default function Dashboard() {
  const { t } = useLanguage()
  
  return (
    <div className="space-y-6">
      {}
      <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-6">
        <div className="flex items-center">
          <HeartIcon className="h-8 w-8 text-emerald-600" />
          <div className="ml-4">
            <h2 className="text-xl font-semibold text-emerald-900">
              {t('dashboard.welcome')}
            </h2>
            <p className="text-emerald-700">
              {t('dashboard.subtitle')}
            </p>
          </div>
        </div>
      </div>

      {}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="flex items-center">
            <CalendarIcon className="h-8 w-8 text-blue-600" />
            <div className="ml-4">
              <p className="text-2xl font-semibold text-gray-900">
                {mockStats.totalAppointments}
              </p>
              <p className="text-sm text-gray-600">{t('dashboard.totalAppointments')}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center">
            <ClockIcon className="h-8 w-8 text-green-600" />
            <div className="ml-4">
              <p className="text-2xl font-semibold text-gray-900">
                {mockStats.completedConsultations}
              </p>
              <p className="text-sm text-gray-600">{t('dashboard.completed')}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center">
            <ExclamationTriangleIcon className="h-8 w-8 text-yellow-600" />
            <div className="ml-4">
              <p className="text-2xl font-semibold text-gray-900">
                {mockStats.pendingReports}
              </p>
              <p className="text-sm text-gray-600">{t('dashboard.pendingReports')}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center">
            <BuildingStorefrontIcon className="h-8 w-8 text-purple-600" />
            <div className="ml-4">
              <p className="text-2xl font-semibold text-gray-900">
                {mockStats.nearbyPharmacies}
              </p>
              <p className="text-sm text-gray-600">{t('dashboard.nearbyPharmacies')}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {}
      <Card>
        <CardHeader>
          <CardTitle>{t('dashboard.quickActions')}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Button className="justify-start h-auto p-4" variant="outline">
              <div className="text-left">
                <CalendarIcon className="h-6 w-6 mb-2" />
                <div className="font-medium">{t('dashboard.bookAppointment')}</div>
                <div className="text-sm text-gray-500">{t('dashboard.bookAppointmentDesc')}</div>
              </div>
            </Button>
            
            <Button className="justify-start h-auto p-4" variant="outline">
              <div className="text-left">
                <HeartIcon className="h-6 w-6 mb-2" />
                <div className="font-medium">{t('dashboard.symptomChecker')}</div>
                <div className="text-sm text-gray-500">{t('dashboard.symptomCheckerDesc')}</div>
              </div>
            </Button>
            
            <Button className="justify-start h-auto p-4" variant="outline">
              <div className="text-left">
                <BuildingStorefrontIcon className="h-6 w-6 mb-2" />
                <div className="font-medium">{t('dashboard.findMedicines')}</div>
                <div className="text-sm text-gray-500">{t('dashboard.findMedicinesDesc')}</div>
              </div>
            </Button>
            
            <Button className="justify-start h-auto p-4" variant="outline">
              <div className="text-left">
                <PhoneIcon className="h-6 w-6 mb-2" />
                <div className="font-medium">{t('dashboard.emergency')}</div>
                <div className="text-sm text-gray-500">{t('dashboard.emergencyDesc')}</div>
              </div>
            </Button>

            <Button className="justify-start h-auto p-4" variant="outline">
              <div className="text-left">
                <ChatBubbleLeftEllipsisIcon className="h-6 w-6 mb-2" />
                <div className="font-medium">{t('dashboard.aiSupport')}</div>
                <div className="text-sm text-gray-500">{t('dashboard.aiSupportDesc')}</div>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>

      {}
      <Card>
        <CardHeader>
          <CardTitle>{t('dashboard.upcomingAppointments')}</CardTitle>
        </CardHeader>
        <CardContent>
          {mockAppointments.length > 0 ? (
            <div className="space-y-4">
              {mockAppointments.map((appointment) => (
                <div
                  key={appointment.id}
                  className="flex items-center justify-between border border-gray-200 rounded-lg p-4"
                >
                  <div className="flex items-center space-x-4">
                    <div className="h-10 w-10 rounded-full bg-emerald-100 flex items-center justify-center">
                      <HeartIcon className="h-5 w-5 text-emerald-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">
                        {appointment.doctorName}
                      </p>
                      <p className="text-sm text-gray-500">
                        {formatDateTime(appointment.scheduledAt)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Badge
                      variant={appointment.status === 'confirmed' ? 'success' : 'warning'}
                    >
                      {t(`appointments.${appointment.status}`)}
                    </Badge>
                    <Button size="sm">
                      {appointment.status === 'confirmed' ? t('appointments.join') : t('appointments.reschedule')}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <CalendarIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">{t('dashboard.noAppointments')}</p>
              <Button className="mt-4">{t('dashboard.bookFirst')}</Button>
            </div>
          )}
        </CardContent>
      </Card>

      {}
      <Card>
        <CardHeader>
          <CardTitle>{t('dashboard.healthTips')}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-start space-x-3">
              <div className="h-2 w-2 rounded-full bg-emerald-500 mt-2" />
              <p className="text-sm text-gray-700">
                {t('dashboard.healthTip1')}
              </p>
            </div>
            <div className="flex items-start space-x-3">
              <div className="h-2 w-2 rounded-full bg-emerald-500 mt-2" />
              <p className="text-sm text-gray-700">
                {t('dashboard.healthTip2')}
              </p>
            </div>
            <div className="flex items-start space-x-3">
              <div className="h-2 w-2 rounded-full bg-emerald-500 mt-2" />
              <p className="text-sm text-gray-700">
                {t('dashboard.healthTip3')}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}