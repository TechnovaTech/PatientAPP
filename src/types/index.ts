export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  gender: 'male' | 'female' | 'other';
  dateOfBirth: string;
  bloodGroup: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  profileImage?: string;
}

export interface EmergencyContact {
  id: string;
  name: string;
  phone: string;
  relationship: 'son' | 'daughter' | 'mother' | 'father' | 'husband' | 'wife' | 'brother' | 'sister' | 'friend';
  isVerified: boolean;
}

export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  experience: number;
  rating: number;
  consultationFee: number;
  isOnline: boolean;
  profileImage?: string;
  clinicAddress?: string;
  availableSlots: string[];
}

export interface Consultation {
  id: string;
  doctorId: string;
  patientId: string;
  type: 'online' | 'offline';
  status: 'requested' | 'accepted' | 'completed' | 'cancelled';
  scheduledTime: string;
  duration?: number;
  notes?: string;
}

export interface MedicalRecord {
  id: string;
  type: 'prescription' | 'lab_report' | 'document';
  title: string;
  date: string;
  fileUri?: string;
  doctorAccess: string[];
}

export interface SOSSettings {
  voiceDetectionEnabled: boolean;
  fallDetectionEnabled: boolean;
  keywords: string[];
  sensitivity: number;
}

export interface SOSEvent {
  id: string;
  timestamp: string;
  triggerSource: 'voice' | 'fall' | 'manual';
  location: {
    latitude: number;
    longitude: number;
  };
  status: 'active' | 'resolved';
  voiceRecording?: string;
}