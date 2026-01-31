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
import { EmergencyContact } from '../../types';
import { COLORS, SPACING, FONT_SIZES } from '../../utils/theme';

const emergencyContactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  phone: z.string().min(10, 'Phone number must be 10 digits').max(10, 'Phone number must be 10 digits'),
  relationship: z.enum(['son', 'daughter', 'mother', 'father', 'husband', 'wife', 'brother', 'sister', 'friend']),
});

type EmergencyContactFormData = z.infer<typeof emergencyContactSchema>;

type EmergencyContactScreenNavigationProp = StackNavigationProp<OnboardingStackParamList, 'EmergencyContact'>;

interface Props {
  navigation: EmergencyContactScreenNavigationProp;
}

const EmergencyContactScreen: React.FC<Props> = ({ navigation }) => {
  const { addEmergencyContact } = useAuthStore();
  const { control, handleSubmit, formState: { errors } } = useForm<EmergencyContactFormData>({
    resolver: zodResolver(emergencyContactSchema),
    defaultValues: {
      relationship: 'mother',
    },
  });

  const onSubmit = (data: EmergencyContactFormData) => {
    const contact: EmergencyContact = {
      id: Date.now().toString(),
      ...data,
      isVerified: false,
    };
    
    addEmergencyContact(contact);
    navigation.navigate('LegalDeclaration');
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <AppHeader title="Emergency Contact" />
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Card style={styles.form}>
          <Text style={styles.title}>Add Emergency Contact</Text>
          <Text style={styles.subtitle}>
            This contact will be notified in case of medical emergencies
          </Text>

          <Controller
            control={control}
            name="name"
            render={({ field: { onChange, onBlur, value } }) => (
              <InputField
                label="Full Name"
                placeholder="Enter contact's full name"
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
            name="phone"
            render={({ field: { onChange, onBlur, value } }) => (
              <InputField
                label="Phone Number"
                placeholder="Enter 10-digit phone number"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                keyboardType="numeric"
                maxLength={10}
                error={errors.phone?.message}
                required
              />
            )}
          />

          <Controller
            control={control}
            name="relationship"
            render={({ field: { onChange, value } }) => (
              <InputField
                label="Relationship"
                placeholder="Select relationship"
                value={value.charAt(0).toUpperCase() + value.slice(1)}
                onChangeText={() => {}} // Mock - in real app would show picker
                editable={false}
                error={errors.relationship?.message}
                required
              />
            )}
          />

          <Card style={styles.warningCard}>
            <Text style={styles.warningTitle}>⚠️ Important</Text>
            <Text style={styles.warningText}>
              This contact will receive emergency notifications and may be contacted by medical professionals in case of emergencies.
            </Text>
          </Card>

          <PrimaryButton
            title="Add Contact"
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

  warningCard: {
    backgroundColor: `${COLORS.warning}10`,
    borderColor: COLORS.warning,
    borderWidth: 1,
    marginBottom: SPACING.lg,
  },
  warningTitle: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },
  warningText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textMuted,
  },
  submitButton: {
    marginTop: SPACING.lg,
  },
});

export default EmergencyContactScreen;