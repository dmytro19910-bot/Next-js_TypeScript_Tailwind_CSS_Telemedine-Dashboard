export interface User {
  id: string
  role: 'patient' | 'doctor' | 'pharmacist' | 'admin'
  name: string
  phone: string
  languages: string[]
  avatar?: string
  createdAt: string
}

export interface PatientProfile extends User {
  role: 'patient'
  dob: string
  sex: 'male' | 'female' | 'other'
  address: {
    village: string
    block: string
    district: string
  }
  emergencyContact: string
  consentRecords: ConsentRecord[]
}

export interface ConsentRecord {
  id: string
  type: 'data_sharing' | 'telemedicine' | 'records_access'
  granted: boolean
  timestamp: string
  version: string
}


export interface VisitPayload {
  diagnosis: string
  prescription: string
  vitals: Record<string, string>
}

export interface VitalsPayload {
  weight?: string
  height?: string
  bp?: string
  sugar?: string
  [key: string]: string | undefined
}

export interface MedicationPayload {
  medication: string
  dosage?: string
  purpose?: string
}

export interface LabResultPayload {
  testType: string
  results: Record<string, string>
  status?: string
}

export type HealthRecordUnion =
  | {
      id: string
      patientId: string
      createdBy: string
      createdAt: string
      recordType: 'visit'
      payload: VisitPayload
      version: number
      syncedAt?: string
    }
  | {
      id: string
      patientId: string
      createdBy: string
      createdAt: string
      recordType: 'vitals'
      payload: VitalsPayload
      version: number
      syncedAt?: string
    }
  | {
      id: string
      patientId: string
      createdBy: string
      createdAt: string
      recordType: 'medication'
      payload: MedicationPayload
      version: number
      syncedAt?: string
    }
  | {
      id: string
      patientId: string
      createdBy: string
      createdAt: string
      recordType: 'lab_result'
      payload: LabResultPayload
      version: number
      syncedAt?: string
    }
  | {
      id: string
      patientId: string
      createdBy: string
      createdAt: string
      recordType: 'allergy'
      payload: Record<string, unknown>
      version: number
      syncedAt?: string
    }

export type HealthRecord = HealthRecordUnion

export interface Appointment {
  id: string
  patientId: string
  doctorId?: string
  doctorName?: string
  status: 'requested' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled'
  scheduledAt: string
  channel: 'video' | 'audio' | 'async'
  notes?: string
  symptoms?: string
  createdAt: string
}

export interface PharmacyInventory {
  pharmacyId: string
  pharmacyName: string
  medicineId: string
  medicineName: string
  stockCount: number
  lastUpdatedAt: string
  price: number
  contactPhone: string
  address: string
}

export interface Medicine {
  id: string
  name: string
  formulation: string
  genericName: string
  dosage?: string
}

export interface SymptomReport {
  id: string
  patientId: string
  text: string
  structuredSymptoms: string[]
  severityScore: number
  triageRecommendation: 'self_care' | 'visit_phc' | 'urgent' | 'emergency'
  aiModelVersion: string
  createdAt: string
}