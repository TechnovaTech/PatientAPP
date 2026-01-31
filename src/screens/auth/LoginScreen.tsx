import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { LinearGradient } from 'expo-linear-gradient';
import { InputField } from '../../components/ui/InputField';
import { PrimaryButton } from '../../components/ui/PrimaryButton';
import { Card } from '../../components/ui/Card';
import { COLORS, SPACING, FONT_SIZES } from '../../utils/theme';

type LoginScreenNavigationProp = StackNavigationProp<any, 'Login'>;

interface Props {
  navigation: LoginScreenNavigationProp;
}

const LoginScreen: React.FC<Props> = ({ navigation }) => {
  const [phone, setPhone] = useState('');

  const handleLogin = () => {
    if (phone.length === 10) {
      console.log('Sending OTP to:', phone);
      // Navigate to OTP screen
    }
  };

  return (
    <LinearGradient
      colors={[COLORS.primary, COLORS.secondary]}
      style={styles.container}
    >
      <KeyboardAvoidingView 
        style={styles.container} 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.logoContainer}>
            <View style={styles.logoPlaceholder}>
              <Text style={styles.logoText}>🏥</Text>
            </View>
            <Text style={styles.appName}>Welcome Back</Text>
            <Text style={styles.tagline}>Enter your phone number</Text>
          </View>

          <Card style={styles.formCard}>
            <InputField
              label="Phone Number"
              placeholder="Enter 10-digit phone number"
              value={phone}
              onChangeText={setPhone}
              keyboardType="numeric"
              maxLength={10}
              required
            />

            <PrimaryButton
              title="Send OTP"
              onPress={handleLogin}
              disabled={phone.length !== 10}
              style={styles.submitButton}
            />
          </Card>

          <Text style={styles.switchText}>
            Don't have an account?{' '}
            <Text 
              style={styles.switchLink}
              onPress={() => navigation.navigate('Register')}
            >
              Register
            </Text>
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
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
  },
  logoContainer: {
    alignItems: 'center',
    marginVertical: SPACING.xxl,
  },
  logoPlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.card,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  logoText: {
    fontSize: 32,
  },
  appName: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: 'bold',
    color: COLORS.card,
    marginBottom: SPACING.sm,
  },
  tagline: {
    fontSize: FONT_SIZES.md,
    color: COLORS.card,
    opacity: 0.9,
  },
  formCard: {
    marginBottom: SPACING.xl,
  },
  submitButton: {
    marginTop: SPACING.lg,
  },
  switchText: {
    textAlign: 'center',
    fontSize: FONT_SIZES.md,
    color: COLORS.card,
  },
  switchLink: {
    color: COLORS.card,
    fontWeight: 'bold',
    textDecorationLine: 'underline',
  },
});

export default LoginScreen;