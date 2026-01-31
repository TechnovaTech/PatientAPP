import React from 'react';
import { View, Text, StyleSheet, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import { OnboardingStackParamList } from '../../navigation/types';
import { AppHeader } from '../../components/ui/AppHeader';
import { InputField } from '../../components/ui/InputField';
import { PrimaryButton } from '../../components/ui/PrimaryButton';
import { Card } from '../../components/ui/Card';
import { useAuthStore } from '../../store/authStore';
import { COLORS, SPACING, FONT_SIZES } from '../../utils/theme';

const profileSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  gender: z.enum(['male', 'female', 'other']),
  dateOfBirth: z.string().min(1, 'Date of birth is required'),
  bloodGroup: z.string().min(1, 'Blood group is required'),
  address: z.string().min(5, 'Address must be at least 5 characters'),
  city: z.string().min(2, 'City is required'),
  state: z.string().min(2, 'State is required'),
  pincode: z.string().min(6, 'Pincode must be 6 digits').max(6, 'Pincode must be 6 digits'),
});

type ProfileFormData = z.infer<typeof profileSchema>;

type ProfileCreateScreenNavigationProp = StackNavigationProp<OnboardingStackParamList, 'ProfileCreate'>;

interface Props {
  navigation: ProfileCreateScreenNavigationProp;
}

const ProfileCreateScreen: React.FC<Props> = ({ navigation }) => {
  const { updateUser } = useAuthStore();
  const { control, handleSubmit, formState: { errors } } = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      gender: 'male',
      bloodGroup: 'A+',
    },
  });

  const onSubmit = (data: ProfileFormData) => {
    updateUser(data);
    navigation.navigate('Permissions');
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <AppHeader title="Create Profile" />
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Card style={styles.form}>
          <Text style={styles.title}>Personal Information</Text>
          <Text style={styles.subtitle}>Please fill in your details</Text>

          <Controller
            control={control}
            name="name"
            render={({ field: { onChange, onBlur, value } }) => (
              <InputField
                label="Full Name"
                placeholder="Enter your full name"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                error={errors.name?.message}
                required
              />
            )}
          />

          <Controller
            control={control}
            name="gender"
            render={({ field: { onChange, value } }) => (
              <InputField
                label="Gender"
                placeholder="Select gender"
                value={value === 'male' ? 'Male' : value === 'female' ? 'Female' : 'Other'}
                onChangeText={() => {}} // Mock - in real app would show picker
                editable={false}
                error={errors.gender?.message}
                required
              />
            )}
          />

          <Controller
            control={control}
            name="dateOfBirth"
            render={({ field: { onChange, onBlur, value } }) => (
              <InputField
                label="Date of Birth"
                placeholder="DD/MM/YYYY"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                error={errors.dateOfBirth?.message}
                required
              />
            )}
          />

          <Controller
            control={control}
            name="bloodGroup"
            render={({ field: { onChange, value } }) => (
              <InputField
                label="Blood Group"
                placeholder="Select blood group"
                value={value}
                onChangeText={() => {}} // Mock - in real app would show picker
                editable={false}
                error={errors.bloodGroup?.message}
                required
              />
            )}
          />

          <Controller
            control={control}
            name="address"
            render={({ field: { onChange, onBlur, value } }) => (
              <InputField
                label="Address"
                placeholder="Enter your address"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                multiline
                numberOfLines={3}
                error={errors.address?.message}
                required
              />
            )}
          />

          <Controller
            control={control}
            name="city"
            render={({ field: { onChange, onBlur, value } }) => (
              <InputField
                label="City"
                placeholder="Enter your city"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                error={errors.city?.message}
                required
              />
            )}
          />

          <Controller
            control={control}
            name="state"
            render={({ field: { onChange, onBlur, value } }) => (
              <InputField
                label="State"
                placeholder="Enter your state"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                error={errors.state?.message}
                required
              />
            )}
          />

          <Controller
            control={control}
            name="pincode"
            render={({ field: { onChange, onBlur, value } }) => (
              <InputField
                label="Pincode"
                placeholder="Enter 6-digit pincode"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                keyboardType="numeric"
                maxLength={6}
                error={errors.pincode?.message}
                required
              />
            )}
          />

          <PrimaryButton
            title="Continue"
            onPress={handleSubmit(onSubmit)}
            style={styles.submitButton}
          />
        </Card>
      </ScrollView>
    </KeyboardAvoidingView>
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
  form: {
    marginBottom: SPACING.lg,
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
    marginBottom: SPACING.lg,
  },

  submitButton: {
    marginTop: SPACING.lg,
  },
});

export default ProfileCreateScreen;