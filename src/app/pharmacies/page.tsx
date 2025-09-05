'use client'

import React, { useState } from 'react'
import { 
  BuildingStorefrontIcon,
  MapPinIcon,
  PhoneIcon,
  ClockIcon,
  MagnifyingGlassIcon,
  CheckCircleIcon,
  XCircleIcon
} from '@heroicons/react/24/outline'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { getTimeAgo } from '@/lib/utils'
import type { PharmacyInventory } from '@/types'

const mockPharmacies = [
  {
    pharmacyId: 'ph_001',
    pharmacyName: 'Nabha Medical Store',
    medicineId: 'med_001',
    medicineName: 'Paracetamol 500mg',
    stockCount: 25,
    lastUpdatedAt: '2025-09-05T09:30:00+05:30',
    price: 15,
    contactPhone: '9876543210',
    address: 'Main Market, Nabha'
  },
  {
    pharmacyId: 'ph_001',
    pharmacyName: 'Nabha Medical Store',
    medicineId: 'med_002',
    medicineName: 'Amoxicillin 250mg',
    stockCount: 12,
    lastUpdatedAt: '2025-09-05T09:30:00+05:30',
    price: 85,
    contactPhone: '9876543210',
    address: 'Main Market, Nabha'
  },
  {
    pharmacyId: 'ph_002',
    pharmacyName: 'Apollo Pharmacy',
    medicineId: 'med_001',
    medicineName: 'Paracetamol 500mg',
    stockCount: 0,
    lastUpdatedAt: '2025-09-05T08:15:00+05:30',
    price: 18,
    contactPhone: '9876543211',
    address: 'Civil Hospital Road, Nabha'
  },
  {
    pharmacyId: 'ph_003',
    pharmacyName: 'Health Plus Pharmacy',
    medicineId: 'med_003',
    medicineName: 'Crocin Advance',
    stockCount: 8,
    lastUpdatedAt: '2025-09-05T10:00:00+05:30',
    price: 22,
    contactPhone: '9876543212',
    address: 'Bus Stand, Nabha'
  },
  {
    pharmacyId: 'ph_002',
    pharmacyName: 'Apollo Pharmacy',
    medicineId: 'med_004',
    medicineName: 'Azithromycin 500mg',
    stockCount: 15,
    lastUpdatedAt: '2025-09-05T08:15:00+05:30',
    price: 120,
    contactPhone: '9876543211',
    address: 'Civil Hospital Road, Nabha'
  }
] as PharmacyInventory[]

const commonMedicines = [
  'Paracetamol',
  'Amoxicillin', 
  'Azithromycin',
  'Crocin',
  'Disprin',
  'Combiflam',
  'Cetirizine',
  'Omeprazole'
]

export default function PharmaciesPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedMedicine, setSelectedMedicine] = useState('')

  const filteredInventory = mockPharmacies.filter(item => {
    const matchesSearch = searchQuery === '' || 
      item.medicineName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.pharmacyName.toLowerCase().includes(searchQuery.toLowerCase())
    
    const matchesMedicine = selectedMedicine === '' ||
      item.medicineName.toLowerCase().includes(selectedMedicine.toLowerCase())
    
    return matchesSearch && matchesMedicine
  })

  const groupedByPharmacy = filteredInventory.reduce((acc, item) => {
    if (!acc[item.pharmacyId]) {
      acc[item.pharmacyId] = {
        pharmacyName: item.pharmacyName,
        address: item.address,
        contactPhone: item.contactPhone,
        medicines: []
      }
    }
    acc[item.pharmacyId].medicines.push(item)
    return acc
  }, {} as Record<string, { pharmacyName: string; address: string; contactPhone: string; medicines: PharmacyInventory[] }>)

  return (
    <div className="space-y-6">
      {}
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Pharmacies</h1>
        <p className="text-gray-600">Find medicines at nearby pharmacies</p>
      </div>

      {}
      <Card>
        <CardContent>
          <div className="space-y-4">
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <Input
                placeholder="Search medicines or pharmacies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <div>
              <p className="text-sm font-medium text-gray-700 mb-2">Common Medicines:</p>
              <div className="flex flex-wrap gap-2">
                {commonMedicines.map((medicine) => (
                  <button
                    key={medicine}
                    onClick={() => setSelectedMedicine(
                      selectedMedicine === medicine ? '' : medicine
                    )}
                    className={`px-3 py-1 text-sm rounded-full border transition-colors ${
                      selectedMedicine === medicine
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    {medicine}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {}
      <div className="space-y-4">
        {Object.keys(groupedByPharmacy).length > 0 ? (
          Object.entries(groupedByPharmacy).map(([pharmacyId, pharmacy]) => (
            <Card key={pharmacyId}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    <BuildingStorefrontIcon className="h-6 w-6 text-emerald-600 mt-1" />
                    <div>
                      <CardTitle className="text-lg">{pharmacy.pharmacyName}</CardTitle>
                      <div className="flex items-center text-sm text-gray-500 mt-1">
                        <MapPinIcon className="h-4 w-4 mr-1" />
                        {pharmacy.address}
                      </div>
                      <div className="flex items-center text-sm text-gray-500 mt-1">
                        <PhoneIcon className="h-4 w-4 mr-1" />
                        {pharmacy.contactPhone}
                      </div>
                    </div>
                  </div>
                  <Button size="sm" variant="outline">
                    <PhoneIcon className="h-4 w-4 mr-1" />
                    Call
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {pharmacy.medicines.map((medicine) => (
                    <div
                      key={`${medicine.pharmacyId}-${medicine.medicineId}`}
                      className="flex items-center justify-between border border-gray-200 rounded-lg p-3"
                    >
                      <div className="flex-1">
                        <div className="flex items-center space-x-3">
                          <div className="flex items-center">
                            {medicine.stockCount > 0 ? (
                              <CheckCircleIcon className="h-5 w-5 text-green-500" />
                            ) : (
                              <XCircleIcon className="h-5 w-5 text-red-500" />
                            )}
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">
                              {medicine.medicineName}
                            </p>
                            <div className="flex items-center space-x-4 text-sm text-gray-500">
                              <span>₹{medicine.price}</span>
                              <span className="flex items-center">
                                <ClockIcon className="h-4 w-4 mr-1" />
                                Updated {getTimeAgo(medicine.lastUpdatedAt)}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Badge
                          variant={medicine.stockCount > 0 ? 'success' : 'danger'}
                        >
                          {medicine.stockCount > 0 
                            ? `${medicine.stockCount} in stock` 
                            : 'Out of stock'
                          }
                        </Badge>
                        {medicine.stockCount > 0 && (
                          <Button size="sm">Reserve</Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <Card>
            <CardContent className="text-center py-8">
              <BuildingStorefrontIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500 mb-2">No medicines found</p>
              <p className="text-sm text-gray-400">
                Try searching for a different medicine or contact pharmacies directly
              </p>
            </CardContent>
          </Card>
        )}
      </div>

      {}
      <Card className="border-yellow-200 bg-yellow-50">
        <CardContent>
          <div className="flex items-start space-x-3">
            <ClockIcon className="h-5 w-5 text-yellow-600 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-yellow-800">
                Emergency Medicine Needed?
              </p>
              <p className="text-sm text-yellow-700 mt-1">
                For urgent medications, call Nabha Civil Hospital at 01763-222222 or 
                visit the 24/7 emergency pharmacy at Civil Hospital.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {}
      <Card className="border-blue-200 bg-blue-50">
        <CardContent>
          <div className="flex items-start space-x-3">
            <ClockIcon className="h-5 w-5 text-blue-600 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-blue-800">
                Stock Information
              </p>
              <p className="text-sm text-blue-700 mt-1">
                Medicine availability is updated by pharmacies. Please call ahead to confirm 
                availability before visiting, especially for critical medications.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}