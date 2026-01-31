import { NavigatorScreenParams } from '@react-navigation/native';

export type AuthStackParamList = {
  Welcome: undefined;
  Login: undefined;
  Register: undefined;
  OTPVerify: { phone: string; type: 'login' | 'register' };
};

export type OnboardingStackParamList = {
  ProfileCreate: undefined;
  Permissions: undefined;
  Terms: undefined;
  EmergencyContact: undefined;
  LegalDeclaration: undefined;
  EmergencyContactOTP: { contactId: string };
  OnboardingComplete: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Doctors: NavigatorScreenParams<DoctorStackParamList>;
  SOS: undefined;
  Records: undefined;
  Profile: undefined;
};

export type DoctorStackParamList = {
  DoctorList: undefined;
  DoctorDetails: { doctorId: string };
  ConsultationRequest: { doctorId: string };
  ConsultationStatus: { consultationId: string };
  VideoCall: { consultationId: string };
  ConsultationComplete: { consultationId: string };
};

export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  Onboarding: NavigatorScreenParams<OnboardingStackParamList>;
  Main: NavigatorScreenParams<MainTabParamList>;
};