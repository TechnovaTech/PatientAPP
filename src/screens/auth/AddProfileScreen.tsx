import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { LinearGradient } from 'expo-linear-gradient';
import { ProfileInput } from '../../components/ui/ProfileInput';
import { PrimaryButton } from '../../components/ui/PrimaryButton';
import { COLORS, SPACING, FONT_SIZES } from '../../utils/theme';

type AddProfileScreenNavigationProp = StackNavigationProp<any, 'AddProfile'>;

interface Props {
  navigation: AddProfileScreenNavigationProp;
}

const AddProfileScreen: React.FC<Props> = ({ navigation }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState('');
  const [address, setAddress] = useState('');

  const handleSaveProfile = () => {
    if (fullName && email && age) {
      console.log('Profile saved:', { fullName, email, age, address });
      navigation.navigate('Main');
    }
  };

  const isFormValid = fullName.length > 0 && email.length > 0 && age.length > 0;

  return (
    <LinearGradient
      colors={[COLORS.primary, COLORS.secondary]}
      style={styles.container}
    >
      <KeyboardAvoidingView 
        style={styles.container} 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        <ScrollView 
          style={styles.content} 
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.logoContainer}>
            <View style={styles.logoPlaceholder}>
              <Text style={styles.logoText}>👤</Text>
            </View>
            <Text style={styles.appName}>Complete Profile</Text>
            <Text style={styles.tagline}>Please fill in your details to continue</Text>
          </View>

          <View style={styles.formContainer}>
            <ProfileInput
              label="Full Name"
              icon="person"
              placeholder="Enter your full name"
              value={fullName}
              onChangeText={setFullName}
              required
            />

            <ProfileInput
              label="Email Address"
              icon="mail"
              placeholder="Enter your email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              required
            />

            <ProfileInput
              label="Age"
              icon="calendar"
              placeholder="Enter your age"
              value={age}
              onChangeText={setAge}
              keyboardType="numeric"
              maxLength={3}
              required
            />

            <ProfileInput
              label="Address"
              icon="location"
              placeholder="Enter your address (optional)"
              value={address}
              onChangeText={setAddress}
              multiline
              numberOfLines={3}
              style={styles.textArea}
            />

            <PrimaryButton
              title="Save Profile"
              onPress={handleSaveProfile}
              disabled={!isFormValid}
              style={styles.submitButton}
            />
          </View>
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
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  logoContainer: {
    alignItems: 'center',
    marginTop: SPACING.xxl,
    marginBottom: SPACING.xxl,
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
    fontSize: FONT_SIZES.xxxl,
    fontWeight: '700',
    color: COLORS.card,
    marginBottom: SPACING.sm,
    textAlign: 'center',
  },
  tagline: {
    fontSize: FONT_SIZES.lg,
    color: 'rgba(255, 255, 255, 0.9)',
    textAlign: 'center',
    fontWeight: '300',
  },
  formContainer: {
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.xl,
  },
  textArea: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  submitButton: {
    marginTop: SPACING.xl,
  },
});

export default AddProfileScreen;