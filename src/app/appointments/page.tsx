'use client'

import React, { useState } from 'react'
import { 
  CalendarIcon, 
  ClockIcon, 
  VideoCameraIcon,
  MicrophoneIcon,
  PlusIcon 
} from '@heroicons/react/24/outline'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Input, Textarea } from '@/components/ui/Input'
import { useLanguage } from '@/contexts/LanguageContext'
import { formatDateTime } from '@/lib/utils'
import type { Appointment } from '@/types'

const mockAppointments: Appointment[] = [
  {
    id: '1',
    patientId: 'pat_123',
    doctorId: 'doc_456',
    doctorName: 'Dr. Shreya Biswas',
    status: 'confirmed',
    scheduledAt: '2025-09-06T10:00:00+05:30',
    channel: 'video',
    notes: 'General checkup',
    symptoms: 'Headache and fatigue',
    createdAt: '2025-09-04T14:30:00+05:30'
  },
  {
    id: '2',
    patientId: 'pat_123',
    doctorId: 'doc_789',
    doctorName: 'Dr. Shrestha Biswas',
    status: 'requested',
    scheduledAt: '2025-09-08T14:30:00+05:30',
    channel: 'audio',
    symptoms: 'Persistent cough',
    createdAt: '2025-09-05T09:15:00+05:30'
  },
  {
    id: '3',
    patientId: 'pat_123',
    doctorId: 'doc_456',
    doctorName: 'Dr. Shreya Biswas',
    status: 'completed',
    scheduledAt: '2025-09-02T16:00:00+05:30',
    channel: 'video',
    notes: 'Prescribed medications for fever',
    symptoms: 'Fever and body ache',
    createdAt: '2025-08-30T11:00:00+05:30'
  }
]

const doctors = [
  { id: 'doc_456', name: 'Dr. Shreya Biswas', specialty: 'General Medicine' },
  { id: 'doc_789', name: 'Dr. Shrestha Biswas', specialty: 'Pediatrics' },
  { id: 'doc_101', name: 'Dr. Rounak Dey', specialty: 'Cardiology' }
]

export default function AppointmentsPage() {
  const { t } = useLanguage()
  const [showBookingForm, setShowBookingForm] = useState(false)
  const [formData, setFormData] = useState({
    doctorId: '',
    scheduledDate: '',
    scheduledTime: '',
    channel: 'video' as 'video' | 'audio' | 'async',
    symptoms: '',
    notes: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Booking appointment:', formData)
    setShowBookingForm(false)
    setFormData({
      doctorId: '',
      scheduledDate: '',
      scheduledTime: '',
      channel: 'video',
      symptoms: '',
      notes: ''
    })
  }

  const getStatusColor = (status: string): 'default' | 'success' | 'warning' | 'danger' | 'info' => {
    switch (status) {
      case 'confirmed': return 'success'
      case 'requested': return 'warning'
      case 'completed': return 'info'
      case 'cancelled': return 'danger'
      default: return 'default'
    }
  }

  const upcomingAppointments = mockAppointments.filter(
    apt => new Date(apt.scheduledAt) > new Date() && apt.status !== 'cancelled'
  )
  
  const pastAppointments = mockAppointments.filter(
    apt => new Date(apt.scheduledAt) < new Date() || apt.status === 'completed'
  )

  return (
    <div className="space-y-6">
      {}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">{t('appointments.title')}</h1>
          <p className="text-gray-600">{t('appointments.subtitle')}</p>
        </div>
        <Button onClick={() => setShowBookingForm(true)}>
          <PlusIcon className="h-4 w-4 mr-2" />
          {t('appointments.bookNew')}
        </Button>
      </div>

      {}
      {showBookingForm && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>{t('appointments.bookNewTitle')}</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {t('appointments.doctor')}
                  </label>
                  <select
                    value={formData.doctorId}
                    onChange={(e) => setFormData(prev => ({ ...prev, doctorId: e.target.value }))}
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    required
                  >
                    <option value="">{t('appointments.selectDoctor')}</option>
                    {doctors.map(doctor => (
                      <option key={doctor.id} value={doctor.id}>
                        {doctor.name} - {doctor.specialty}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label={t('appointments.date')}
                    type="date"
                    value={formData.scheduledDate}
                    onChange={(e) => setFormData(prev => ({ ...prev, scheduledDate: e.target.value }))}
                    min={new Date().toISOString().split('T')[0]}
                    required
                  />
                  <Input
                    label={t('appointments.time')}
                    type="time"
                    value={formData.scheduledTime}
                    onChange={(e) => setFormData(prev => ({ ...prev, scheduledTime: e.target.value }))}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t('appointments.consultationType')}
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, channel: 'video' }))}
                      className={`p-3 text-center rounded-md border ${
                        formData.channel === 'video'
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                          : 'border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      <VideoCameraIcon className="h-5 w-5 mx-auto mb-1" />
                      <div className="text-xs">{t('appointments.video')}</div>
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, channel: 'audio' }))}
                      className={`p-3 text-center rounded-md border ${
                        formData.channel === 'audio'
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                          : 'border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      <MicrophoneIcon className="h-5 w-5 mx-auto mb-1" />
                      <div className="text-xs">{t('appointments.audio')}</div>
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, channel: 'async' }))}
                      className={`p-3 text-center rounded-md border ${
                        formData.channel === 'async'
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                          : 'border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      <CalendarIcon className="h-5 w-5 mx-auto mb-1" />
                      <div className="text-xs">{t('appointments.message')}</div>
                    </button>
                  </div>
                </div>

                <Textarea
                  label={t('appointments.symptoms')}
                  placeholder={t('appointments.symptomsPlaceholder')}
                  value={formData.symptoms}
                  onChange={(e) => setFormData(prev => ({ ...prev, symptoms: e.target.value }))}
                  rows={3}
                  required
                />

                <Textarea
                  label={t('appointments.additionalNotes')}
                  placeholder={t('appointments.notesPlaceholder')}
                  value={formData.notes}
                  onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
                  rows={2}
                />

                <div className="flex gap-3">
                  <Button type="submit" className="flex-1">
                    {t('appointments.book')}
                  </Button>
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={() => setShowBookingForm(false)}
                  >
                    {t('appointments.cancel')}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}

      {}
      <Card>
        <CardHeader>
          <CardTitle>{t('appointments.upcoming')}</CardTitle>
        </CardHeader>
        <CardContent>
          {upcomingAppointments.length > 0 ? (
            <div className="space-y-4">
              {upcomingAppointments.map((appointment) => (
                <div
                  key={appointment.id}
                  className="border border-gray-200 rounded-lg p-4"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className="h-10 w-10 rounded-full bg-emerald-100 flex items-center justify-center">
                        {appointment.channel === 'video' ? (
                          <VideoCameraIcon className="h-5 w-5 text-emerald-600" />
                        ) : (
                          <MicrophoneIcon className="h-5 w-5 text-emerald-600" />
                        )}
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
                      <Badge variant={getStatusColor(appointment.status)}>
                        {t(`appointments.${appointment.status}`)}
                      </Badge>
                      {appointment.status === 'confirmed' && (
                        <Button size="sm">{t('appointments.join')}</Button>
                      )}
                    </div>
                  </div>
                  
                  {appointment.symptoms && (
                    <div className="mt-3">
                      <p className="text-sm font-medium text-gray-700">{t('appointments.symptoms')}:</p>
                      <p className="text-sm text-gray-600">{appointment.symptoms}</p>
                    </div>
                  )}
                  
                  {appointment.notes && (
                    <div className="mt-2">
                      <p className="text-sm font-medium text-gray-700">{t('common.notes')}:</p>
                      <p className="text-sm text-gray-600">{appointment.notes}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <CalendarIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">{t('dashboard.noAppointments')}</p>
              <Button className="mt-4" onClick={() => setShowBookingForm(true)}>
                {t('dashboard.bookFirst')}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {}
      <Card>
        <CardHeader>
          <CardTitle>{t('appointments.past')}</CardTitle>
        </CardHeader>
        <CardContent>
          {pastAppointments.length > 0 ? (
            <div className="space-y-4">
              {pastAppointments.map((appointment) => (
                <div
                  key={appointment.id}
                  className="border border-gray-200 rounded-lg p-4 opacity-75"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className="h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center">
                        <ClockIcon className="h-5 w-5 text-gray-600" />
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
                    <Badge variant={getStatusColor(appointment.status)}>
                      {t(`appointments.${appointment.status}`)}
                    </Badge>
                  </div>
                  
                  {appointment.symptoms && (
                    <div className="mt-3">
                      <p className="text-sm font-medium text-gray-700">{t('appointments.symptoms')}:</p>
                      <p className="text-sm text-gray-600">{appointment.symptoms}</p>
                    </div>
                  )}
                  
                  {appointment.notes && (
                    <div className="mt-2">
                      <p className="text-sm font-medium text-gray-700">{t('appointments.treatment')}:</p>
                      <p className="text-sm text-gray-600">{appointment.notes}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500 py-4">No past appointments</p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}