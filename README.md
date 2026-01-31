# Patient Healthcare App

A production-ready Customer Mobile Application (Patient App) built with React Native + TypeScript using Expo.

## Features

### 🔐 Authentication & Onboarding
- Welcome screen with app branding
- Login/Register with phone number
- OTP verification
- Complete profile creation
- Permission requests (Microphone, Location, Motion sensors)
- Terms & Conditions acceptance
- Emergency contact setup with legal declaration
- Emergency contact OTP verification

### 🏠 Main App Features
- **Home Dashboard**: Quick actions, upcoming consultations, emergency contact summary, SOS status
- **Doctor Consultation**: Search doctors, view profiles, book consultations, video calls
- **SOS Emergency System**: Voice-triggered SOS, fall detection, manual emergency trigger
- **Medical Records**: Upload prescriptions, lab reports, document management
- **Profile Management**: Personal info, emergency contacts, settings

### 🎨 UI/UX
- Clean medical theme with professional colors
- Consistent spacing and typography
- Reusable components
- Smooth navigation with React Navigation
- Bottom tab navigation with nested stacks

## Tech Stack

- **Framework**: React Native with Expo SDK 51
- **Language**: TypeScript
- **Navigation**: React Navigation v6
- **State Management**: Zustand
- **Form Validation**: React Hook Form + Zod
- **UI Components**: Custom components with consistent theming
- **Icons**: Expo Vector Icons (Ionicons)

## Project Structure

```
src/
├── components/
│   ├── ui/           # Reusable UI components
│   └── forms/        # Form-specific components
├── screens/
│   ├── auth/         # Authentication screens
│   ├── onboarding/   # Onboarding flow screens
│   ├── main/         # Main app screens
│   └── doctors/      # Doctor consultation screens
├── navigation/       # Navigation configuration
├── store/           # Zustand stores
├── types/           # TypeScript type definitions
└── utils/           # Utilities and theme
```

## Installation & Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm start
   ```

3. **Run on device/simulator**:
   ```bash
   # iOS
   npm run ios
   
   # Android
   npm run android
   
   # Web
   npm run web
   ```

## Key Components

### Reusable UI Components
- `PrimaryButton` - Consistent button styling
- `InputField` - Form input with validation
- `Card` - Container with shadow and rounded corners
- `AppHeader` - Navigation header
- `OTPInput` - OTP verification input

### Navigation Structure
- **Auth Stack**: Welcome → Login/Register → OTP Verify
- **Onboarding Stack**: Profile → Permissions → Terms → Emergency Contact → Legal Declaration → OTP Verify → Complete
- **Main App**: Bottom tabs (Home, Doctors, SOS, Records, Profile)
- **Doctor Stack**: List → Details → Request → Status → Video Call → Complete

### State Management
- `authStore` - User authentication and profile data
- `appStore` - App-wide data (doctors, consultations, medical records, SOS settings)

## Mock Data & Features

This is a frontend-only implementation with mock data:
- Simulated OTP verification
- Mock doctor profiles and availability
- Simulated video call interface
- Mock file uploads for medical records
- Simulated SOS triggers and emergency responses

## Color Scheme

- **Primary**: #0EA5E9 (Medical Blue)
- **Secondary**: #22C55E (Health Green)
- **Background**: #F8FAFC
- **Card**: #FFFFFF
- **Text Primary**: #0F172A
- **Text Muted**: #64748B
- **Border**: #E2E8F0

## Development Notes

- All screens are fully functional with navigation
- Form validation implemented with Zod schemas
- Responsive design for different screen sizes
- TypeScript for type safety
- Clean architecture with separation of concerns
- Mock permission requests (real permissions would require device-specific implementation)

## Future Enhancements

- Backend integration for real data
- Real-time video calling with WebRTC
- Push notifications
- Offline data synchronization
- Advanced SOS features with actual device sensors
- Payment integration for consultations
- Multi-language support