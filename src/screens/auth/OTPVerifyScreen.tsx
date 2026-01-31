import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { OTPInput } from '../../components/ui/OTPInput';
import { PrimaryButton } from '../../components/ui/PrimaryButton';
import { COLORS, SPACING, FONT_SIZES } from '../../utils/theme';

type OTPVerifyScreenNavigationProp = StackNavigationProp<any, 'OTPVerify'>;
type OTPVerifyScreenRouteProp = RouteProp<any, 'OTPVerify'>;

interface Props {
  navigation: OTPVerifyScreenNavigationProp;
  route: OTPVerifyScreenRouteProp;
}

const OTPVerifyScreen: React.FC<Props> = ({ navigation, route }) => {
  const { phone, type } = route.params;
  const [otp, setOtp] = useState('');

  const handleVerify = () => {
    if (otp.length === 5) {
      console.log('OTP verified:', otp);
      if (type === 'register') {
        navigation.navigate('AddProfile');
      } else {
        navigation.navigate('Main');
      }
    }
  };

  return (
    <LinearGradient
      colors={[COLORS.primary, COLORS.secondary]}
      style={styles.container}
    >
      <View style={styles.content}>
        <View style={styles.logoContainer}>
          <View style={styles.logoPlaceholder}>
            <Text style={styles.logoText}>🏥</Text>
          </View>
          <Text style={styles.appName}>Verify OTP</Text>
          <Text style={styles.tagline}>Enter the 5-digit code sent to {phone}</Text>
        </View>

        <View style={styles.otpContainer}>
          <OTPInput length={5} onComplete={setOtp} />
        </View>
        
        <PrimaryButton
          title="Verify OTP"
          onPress={handleVerify}
          style={styles.submitButton}
        />

        <Text style={styles.resendText}>
          Didn't receive code?{' '}
          <Text style={styles.resendLink}>
            Resend
          </Text>
        </Text>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: SPACING.xl,
    justifyContent: 'center',
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: SPACING.xxl * 2,
  },
  logoPlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.xl,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  logoText: {
    fontSize: 40,
  },
  appName: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: '700',
    color: COLORS.card,
    marginBottom: SPACING.sm,
  },
  tagline: {
    fontSize: FONT_SIZES.md,
    color: 'rgba(255, 255, 255, 0.9)',
    textAlign: 'center',
  },
  otpContainer: {
    alignItems: 'center',
    marginBottom: SPACING.xxl,
  },
  submitButton: {
    marginBottom: SPACING.xl,
  },
  resendText: {
    textAlign: 'center',
    fontSize: FONT_SIZES.md,
    color: COLORS.card,
  },
  resendLink: {
    fontWeight: 'bold',
    textDecorationLine: 'underline',
  },
});

export default OTPVerifyScreen;