import { create } from 'zustand';
import { Doctor, Consultation, MedicalRecord, SOSSettings, SOSEvent } from '../types';

interface AppState {
  doctors: Doctor[];
  consultations: Consultation[];
  medicalRecords: MedicalRecord[];
  sosSettings: SOSSettings;
  sosEvents: SOSEvent[];
  
  // Doctor actions
  setDoctors: (doctors: Doctor[]) => void;
  addConsultation: (consultation: Consultation) => void;
  updateConsultation: (id: string, updates: Partial<Consultation>) => void;
  
  // Medical records
  addMedicalRecord: (record: MedicalRecord) => void;
  updateMedicalRecord: (id: string, updates: Partial<MedicalRecord>) => void;
  
  // SOS actions
  updateSOSSettings: (settings: Partial<SOSSettings>) => void;
  addSOSEvent: (event: SOSEvent) => void;
  resolveSOSEvent: (id: string) => void;
}

// Mock data
const mockDoctors: Doctor[] = [
  {
    id: '1',
    name: 'Dr. Sarah Johnson',
    specialization: 'Cardiologist',
    experience: 8,
    rating: 4.8,
    consultationFee: 500,
    isOnline: true,
    clinicAddress: '123 Medical Center, City',
    availableSlots: ['10:00 AM', '2:00 PM', '4:00 PM'],
  },
  {
    id: '2',
    name: 'Dr. Michael Chen',
    specialization: 'General Physician',
    experience: 12,
    rating: 4.9,
    consultationFee: 300,
    isOnline: false,
    clinicAddress: '456 Health Plaza, City',
    availableSlots: ['9:00 AM', '11:00 AM', '3:00 PM'],
  },
];

export const useAppStore = create<AppState>((set, get) => ({
  doctors: mockDoctors,
  consultations: [],
  medicalRecords: [],
  sosSettings: {
    voiceDetectionEnabled: false,
    fallDetectionEnabled: false,
    keywords: ['Help', 'Help Help'],
    sensitivity: 0.7,
  },
  sosEvents: [],
  
  setDoctors: (doctors) => set({ doctors }),
  
  addConsultation: (consultation) => set((state) => ({
    consultations: [...state.consultations, consultation]
  })),
  
  updateConsultation: (id, updates) => set((state) => ({
    consultations: state.consultations.map(consultation =>
      consultation.id === id ? { ...consultation, ...updates } : consultation
    )
  })),
  
  addMedicalRecord: (record) => set((state) => ({
    medicalRecords: [...state.medicalRecords, record]
  })),
  
  updateMedicalRecord: (id, updates) => set((state) => ({
    medicalRecords: state.medicalRecords.map(record =>
      record.id === id ? { ...record, ...updates } : record
    )
  })),
  
  updateSOSSettings: (settings) => set((state) => ({
    sosSettings: { ...state.sosSettings, ...settings }
  })),
  
  addSOSEvent: (event) => set((state) => ({
    sosEvents: [...state.sosEvents, event]
  })),
  
  resolveSOSEvent: (id) => set((state) => ({
    sosEvents: state.sosEvents.map(event =>
      event.id === id ? { ...event, status: 'resolved' as const } : event
    )
  })),
}));