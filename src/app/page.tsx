'use client'

import React from 'react'
import { 
  CalendarIcon, 
  ClockIcon, 
  HeartIcon, 
  BuildingStorefrontIcon,
  PhoneIcon,
  ExclamationTriangleIcon 
} from '@heroicons/react/24/outline'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { formatDateTime } from '@/lib/utils'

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
  return (
    <div className="space-y-6">
      {}
      <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-6">
        <div className="flex items-center">
          <HeartIcon className="h-8 w-8 text-emerald-600" />
          <div className="ml-4">
            <h2 className="text-xl font-semibold text-emerald-900">
              Welcome to Nabha Telemedicine
            </h2>
            <p className="text-emerald-700">
              Access healthcare from your village. Connect with doctors, manage your health records, and find medicines locally.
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
              <p className="text-sm text-gray-600">Total Appointments</p>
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
              <p className="text-sm text-gray-600">Completed</p>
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
              <p className="text-sm text-gray-600">Pending Reports</p>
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
              <p className="text-sm text-gray-600">Nearby Pharmacies</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Button className="justify-start h-auto p-4" variant="outline">
              <div className="text-left">
                <CalendarIcon className="h-6 w-6 mb-2" />
                <div className="font-medium">Book Appointment</div>
                <div className="text-sm text-gray-500">Schedule a consultation</div>
              </div>
            </Button>
            
            <Button className="justify-start h-auto p-4" variant="outline">
              <div className="text-left">
                <HeartIcon className="h-6 w-6 mb-2" />
                <div className="font-medium">Symptom Checker</div>
                <div className="text-sm text-gray-500">Check your symptoms</div>
              </div>
            </Button>
            
            <Button className="justify-start h-auto p-4" variant="outline">
              <div className="text-left">
                <BuildingStorefrontIcon className="h-6 w-6 mb-2" />
                <div className="font-medium">Find Medicines</div>
                <div className="text-sm text-gray-500">Search local pharmacies</div>
              </div>
            </Button>
            
            <Button className="justify-start h-auto p-4" variant="outline">
              <div className="text-left">
                <PhoneIcon className="h-6 w-6 mb-2" />
                <div className="font-medium">Emergency</div>
                <div className="text-sm text-gray-500">Call for help</div>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>

      {}
      <Card>
        <CardHeader>
          <CardTitle>Upcoming Appointments</CardTitle>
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
                      {appointment.status}
                    </Badge>
                    <Button size="sm">
                      {appointment.status === 'confirmed' ? 'Join' : 'Reschedule'}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <CalendarIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">No upcoming appointments</p>
              <Button className="mt-4">Book Your First Appointment</Button>
            </div>
          )}
        </CardContent>
      </Card>

      {}
      <Card>
        <CardHeader>
          <CardTitle>Health Tips for Rural Areas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-start space-x-3">
              <div className="h-2 w-2 rounded-full bg-emerald-500 mt-2" />
              <p className="text-sm text-gray-700">
                Drink clean water and maintain hygiene to prevent waterborne diseases.
              </p>
            </div>
            <div className="flex items-start space-x-3">
              <div className="h-2 w-2 rounded-full bg-emerald-500 mt-2" />
              <p className="text-sm text-gray-700">
                Keep your vaccination records updated and follow the immunization schedule.
              </p>
            </div>
            <div className="flex items-start space-x-3">
              <div className="h-2 w-2 rounded-full bg-emerald-500 mt-2" />
              <p className="text-sm text-gray-700">
                Seek immediate medical attention for fever, persistent cough, or unusual symptoms.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}