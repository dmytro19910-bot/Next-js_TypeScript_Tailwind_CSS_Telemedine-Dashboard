'use client'

import React from 'react'
import { 
  DocumentTextIcon,
  HeartIcon,
  BeakerIcon
} from '@heroicons/react/24/outline'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { useLanguage } from '@/contexts/LanguageContext'
import { formatDateTime } from '@/lib/utils'
import type { HealthRecord, VisitPayload, VitalsPayload, MedicationPayload, LabResultPayload } from '@/types'

type BadgeVariant = 'default' | 'success' | 'warning' | 'danger' | 'info'

const mockHealthRecords: HealthRecord[] = [
  {
    id: 'hr_001',
    patientId: 'pat_123',
    createdBy: 'Dr. Shreya Biswas',
    createdAt: '2025-09-02T16:00:00+05:30',
    recordType: 'visit',
    payload: {
      diagnosis: 'Viral fever',
      prescription: 'Paracetamol 500mg, Rest for 3 days',
      vitals: { temperature: '101°F', bp: '120/80', pulse: '85' }
    },
    version: 1,
    syncedAt: '2025-09-02T16:05:00+05:30'
  },
  {
    id: 'hr_002',
    patientId: 'pat_123',
    createdBy: 'Self',
    createdAt: '2025-08-28T10:30:00+05:30',
    recordType: 'vitals',
    payload: {
      weight: '70kg',
      height: '170cm',
      bp: '118/78',
      sugar: '95mg/dL'
    },
    version: 1,
    syncedAt: '2025-08-28T10:35:00+05:30'
  },
  {
    id: 'hr_003',
    patientId: 'pat_123',
    createdBy: 'Dr. Shrestha Biswas',
    createdAt: '2025-08-15T14:00:00+05:30',
    recordType: 'medication',
    payload: {
      medication: 'Azithromycin 500mg',
      dosage: '1 tablet daily for 5 days',
      purpose: 'Respiratory infection'
    },
    version: 1,
    syncedAt: '2025-08-15T14:05:00+05:30'
  },
  {
    id: 'hr_004',
    patientId: 'pat_123',
    createdBy: 'Lab Technician',
    createdAt: '2025-08-10T09:00:00+05:30',
    recordType: 'lab_result',
    payload: {
      testType: 'Blood Test',
      results: {
        'Hemoglobin': '13.5 g/dL',
        'WBC Count': '7500/μL',
        'Platelet Count': '250,000/μL'
      },
      status: 'Normal'
    },
    version: 1,
    syncedAt: '2025-08-10T09:15:00+05:30'
  }
]

const getRecordIcon = (type: string) => {
  switch (type) {
    case 'visit': return DocumentTextIcon
    case 'vitals': return HeartIcon
    case 'medication': return BeakerIcon
    case 'lab_result': return BeakerIcon
    default: return DocumentTextIcon
  }
}

const getRecordColor = (type: HealthRecord['recordType']): BadgeVariant => {
  switch (type) {
    case 'visit': return 'info'
    case 'vitals': return 'success'
    case 'medication': return 'warning'
    case 'lab_result': return 'default'
    default: return 'default'
  }
}

export default function HealthRecordsPage() {
  const { t } = useLanguage()
  
  return (
    <div className="space-y-6">
      {}
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">{t('records.title')}</h1>
        <p className="text-gray-600">{t('records.subtitle')}</p>
      </div>

      {}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
        <Card>
          <CardContent className="text-center">
            <DocumentTextIcon className="h-8 w-8 text-blue-600 mx-auto mb-2" />
            <p className="text-2xl font-semibold text-gray-900">
              {mockHealthRecords.filter(r => r.recordType === 'visit').length}
            </p>
            <p className="text-sm text-gray-600">{t('records.visits')}</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="text-center">
            <HeartIcon className="h-8 w-8 text-red-600 mx-auto mb-2" />
            <p className="text-2xl font-semibold text-gray-900">
              {mockHealthRecords.filter(r => r.recordType === 'vitals').length}
            </p>
            <p className="text-sm text-gray-600">{t('records.vitals')}</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="text-center">
            <BeakerIcon className="h-8 w-8 text-yellow-600 mx-auto mb-2" />
            <p className="text-2xl font-semibold text-gray-900">
              {mockHealthRecords.filter(r => r.recordType === 'medication').length}
            </p>
            <p className="text-sm text-gray-600">{t('records.medications')}</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="text-center">
            <BeakerIcon className="h-8 w-8 text-green-600 mx-auto mb-2" />
            <p className="text-2xl font-semibold text-gray-900">
              {mockHealthRecords.filter(r => r.recordType === 'lab_result').length}
            </p>
            <p className="text-sm text-gray-600">{t('records.labResults')}</p>
          </CardContent>
        </Card>
      </div>

      {}
      <Card>
        <CardHeader>
          <CardTitle>{t('records.timeline')}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockHealthRecords.map((record) => {
              const IconComponent = getRecordIcon(record.recordType)
              return (
                <div
                  key={record.id}
                  className="border border-gray-200 rounded-lg p-4"
                >
                  <div className="flex items-start space-x-4">
                    <div className="h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center">
                      <IconComponent className="h-5 w-5 text-gray-600" />
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <p className="font-medium text-gray-900">
                            {t(`records.${record.recordType}`)}
                          </p>
                          <p className="text-sm text-gray-500">
                            By {record.createdBy} • {formatDateTime(record.createdAt)}
                          </p>
                        </div>
                        <Badge variant={getRecordColor(record.recordType)}>
                          {t(`records.${record.recordType}`)}
                        </Badge>
                      </div>
                      
                                <div className="bg-gray-50 rounded-md p-3">
                                  {record.recordType === 'visit' && (
                                    (() => {
                                      const payload = record.payload as VisitPayload
                                      return (
                                        <div className="space-y-2">
                                          <p><span className="font-medium">{t('records.diagnosis')}:</span> {payload.diagnosis}</p>
                                          <p><span className="font-medium">{t('records.prescription')}:</span> {payload.prescription}</p>
                                          <div>
                                            <span className="font-medium">Vitals:</span>
                                            <div className="ml-4 text-sm">
                                              {Object.entries(payload.vitals).map(([key, value]) => (
                                                <p key={key}>{key}: {value}</p>
                                              ))}
                                            </div>
                                          </div>
                                        </div>
                                      )
                                    })()
                                  )}
                        
                        {record.recordType === 'vitals' && (
                          (() => {
                            const payload = record.payload as VitalsPayload
                            return (
                              <div className="grid grid-cols-2 gap-4 text-sm">
                                {Object.entries(payload).map(([key, value]) => (
                                  <div key={key}>
                                    <span className="font-medium">{key}:</span> {value}
                                  </div>
                                ))}
                              </div>
                            )
                          })()
                        )}
                        
                        {record.recordType === 'medication' && (
                          (() => {
                            const payload = record.payload as MedicationPayload
                            return (
                              <div className="space-y-1">
                                <p><span className="font-medium">{t('records.medicine')}:</span> {payload.medication}</p>
                                <p><span className="font-medium">{t('records.dosage')}:</span> {payload.dosage}</p>
                                <p><span className="font-medium">{t('records.purpose')}:</span> {payload.purpose}</p>
                              </div>
                            )
                          })()
                        )}
                        
                        {record.recordType === 'lab_result' && (
                          (() => {
                            const payload = record.payload as LabResultPayload
                            return (
                              <div className="space-y-2">
                                <p><span className="font-medium">{t('records.test')}:</span> {payload.testType}</p>
                                <p><span className="font-medium">{t('records.status')}:</span> {payload.status}</p>
                                <div>
                                  <span className="font-medium">{t('records.results')}:</span>
                                  <div className="ml-4 text-sm">
                                    {Object.entries(payload.results).map(([test, result]) => (
                                      <p key={test}>{test}: {result}</p>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            )
                          })()
                        )}
                      </div>
                      
                      {record.syncedAt && (
                        <p className="text-xs text-gray-400 mt-2">
                          {t('records.synced')}: {formatDateTime(record.syncedAt)}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {}
      <Card className="border-green-200 bg-green-50">
        <CardContent>
          <div className="flex items-start space-x-3">
            <DocumentTextIcon className="h-5 w-5 text-green-600 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-green-800">
                {t('records.offlineAccess')}
              </p>
              <p className="text-sm text-green-700 mt-1">
                {t('records.offlineDesc')}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}