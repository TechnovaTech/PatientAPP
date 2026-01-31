import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp } from '@react-navigation/native';
import { OnboardingStackParamList } from '../../navigation/types';
import { AppHeader } from '../../components/ui/AppHeader';
import { OTPInput } from '../../components/ui/OTPInput';
import { PrimaryButton } from '../../components/ui/PrimaryButton';
import { Card } from '../../components/ui/Card';
import { useAuthStore } from '../../store/authStore';
import { COLORS, SPACING, FONT_SIZES } from '../../utils/theme';

type EmergencyContactOTPScreenNavigationProp = StackNavigationProp<OnboardingStackParamList, 'EmergencyContactOTP'>;
type EmergencyContactOTPScreenRouteProp = RouteProp<OnboardingStackParamList, 'EmergencyContactOTP'>;

interface Props {
  navigation: EmergencyContactOTPScreenNavigationProp;
  route: EmergencyContactOTPScreenRouteProp;
}

const EmergencyContactOTPScreen: React.FC<Props> = ({ navigation, route }) => {
  const { contactId } = route.params;
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { emergencyContacts, verifyEmergencyContact } = useAuthStore();
  
  const contact = emergencyContacts.find(c => c.id === contactId);

  const handleOTPComplete = (otpValue: string) => {
    setOtp(otpValue);
  };

  const handleVerify = async () => {
    if (otp.length !== 6) {
      Alert.alert('Error', 'Please enter complete OTP');
      return;
    }

    setIsLoading(true);
    
    // Simulate OTP verification
    setTimeout(() => {
      setIsLoading(false);
      verifyEmergencyContact(contactId);
      navigation.navigate('OnboardingComplete');
    }, 2000);
  };

  const handleResendOTP = () => {
    Alert.alert('OTP Sent', `A new OTP has been sent to ${contact?.phone}`);
  };

  if (!contact) {
    return (
      <View style={styles.container}>
        <AppHeader title="Verify Contact" />
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Contact not found</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <AppHeader title="Verify Emergency Contact" />
      
      <View style={styles.content}>
        <Card style={styles.infoCard}>
          <Text style={styles.title}>Verify Emergency Contact</Text>
          <Text style={styles.subtitle}>
            We've sent a 6-digit verification code to
          </Text>
          <Text style={styles.contactInfo}>
            {contact.name} - {contact.phone}
          </Text>
          <Text style={styles.description}>
            This verifies their identity and confirms their agreement to the legal responsibilities.
          </Text>
        </Card>

        <Card style={styles.otpCard}>
          <OTPInput length={6} onComplete={handleOTPComplete} />
        </Card>

        <PrimaryButton
          title={isLoading ? "Verifying..." : "Verify & Complete"}
          onPress={handleVerify}
          disabled={isLoading || otp.length !== 6}
          style={styles.verifyButton}
        />

        <Text style={styles.resendText}>
          Didn't receive the code?{' '}
          <Text style={styles.resendLink} onPress={handleResendOTP}>
            Resend
          </Text>
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flex: 1,
    padding: SPACING.md,
  },
  infoCard: {
    marginBottom: SPACING.md,
  },
  title: {
    fontSize: FONT_SIZES.xl,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
  },
  subtitle: {
    fontSize: FONT_SIZES.md,
    color: COLORS.textMuted,
    marginBottom: SPACING.xs,
  },
  contactInfo: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.primary,
    marginBottom: SPACING.sm,
  },
  description: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textMuted,
    lineHeight: 18,
  },
  otpCard: {
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  verifyButton: {
    marginBottom: SPACING.md,
  },
  resendText: {
    textAlign: 'center',
    fontSize: FONT_SIZES.sm,
    color: COLORS.textMuted,
  },
  resendLink: {
    color: COLORS.primary,
    fontWeight: '600',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: FONT_SIZES.lg,
    color: COLORS.error,
  },
});

export default EmergencyContactOTPScreen;