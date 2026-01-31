import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { OnboardingStackParamList } from './types';
import ProfileCreateScreen from '../screens/onboarding/ProfileCreateScreen';
import PermissionsScreen from '../screens/onboarding/PermissionsScreen';
import TermsScreen from '../screens/onboarding/TermsScreen';
import EmergencyContactScreen from '../screens/onboarding/EmergencyContactScreen';
import LegalDeclarationScreen from '../screens/onboarding/LegalDeclarationScreen';
import EmergencyContactOTPScreen from '../screens/onboarding/EmergencyContactOTPScreen';
import OnboardingCompleteScreen from '../screens/onboarding/OnboardingCompleteScreen';

const Stack = createStackNavigator<OnboardingStackParamList>();

const OnboardingNavigator: React.FC = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ProfileCreate" component={ProfileCreateScreen} />
      <Stack.Screen name="Permissions" component={PermissionsScreen} />
      <Stack.Screen name="Terms" component={TermsScreen} />
      <Stack.Screen name="EmergencyContact" component={EmergencyContactScreen} />
      <Stack.Screen name="LegalDeclaration" component={LegalDeclarationScreen} />
      <Stack.Screen name="EmergencyContactOTP" component={EmergencyContactOTPScreen} />
      <Stack.Screen name="OnboardingComplete" component={OnboardingCompleteScreen} />
    </Stack.Navigator>
  );
};

export default OnboardingNavigator;