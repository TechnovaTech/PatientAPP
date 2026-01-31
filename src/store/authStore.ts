import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User, EmergencyContact } from '../types';

interface AuthState {
  isAuthenticated: boolean;
  hasCompletedOnboarding: boolean;
  user: User | null;
  emergencyContacts: EmergencyContact[];
  login: (user: User) => void;
  logout: () => void;
  updateUser: (user: Partial<User>) => void;
  completeOnboarding: () => void;
  addEmergencyContact: (contact: EmergencyContact) => void;
  updateEmergencyContact: (id: string, contact: Partial<EmergencyContact>) => void;
  verifyEmergencyContact: (id: string) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      isAuthenticated: false,
      hasCompletedOnboarding: false,
      user: null,
      emergencyContacts: [],
      
      login: (user) => set({ isAuthenticated: true, user }),
      
      logout: () => set({ 
        isAuthenticated: false, 
        hasCompletedOnboarding: false, 
        user: null,
        emergencyContacts: []
      }),
      
      updateUser: (userData) => set((state) => ({
        user: state.user ? { ...state.user, ...userData } : null
      })),
      
      completeOnboarding: () => set({ hasCompletedOnboarding: true }),
      
      addEmergencyContact: (contact) => set((state) => ({
        emergencyContacts: [...state.emergencyContacts, contact]
      })),
      
      updateEmergencyContact: (id, contactData) => set((state) => ({
        emergencyContacts: state.emergencyContacts.map(contact =>
          contact.id === id ? { ...contact, ...contactData } : contact
        )
      })),
      
      verifyEmergencyContact: (id) => set((state) => ({
        emergencyContacts: state.emergencyContacts.map(contact =>
          contact.id === id ? { ...contact, isVerified: true } : contact
        )
      })),
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);