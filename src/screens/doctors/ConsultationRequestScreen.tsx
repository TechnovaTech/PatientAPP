import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { DoctorStackParamList } from '../../navigation/types';
import { AppHeader } from '../../components/ui/AppHeader';
import { Card } from '../../components/ui/Card';
import { PrimaryButton } from '../../components/ui/PrimaryButton';
import { useAppStore } from '../../store/appStore';
import { useAuthStore } from '../../store/authStore';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS } from '../../utils/theme';

type ConsultationRequestScreenNavigationProp = StackNavigationProp<DoctorStackParamList, 'ConsultationRequest'>;
type ConsultationRequestScreenRouteProp = RouteProp<DoctorStackParamList, 'ConsultationRequest'>;

interface Props {
  navigation: ConsultationRequestScreenNavigationProp;
  route: ConsultationRequestScreenRouteProp;
}

const ConsultationRequestScreen: React.FC<Props> = ({ navigation, route }) => {
  const { doctorId } = route.params;
  const { doctors, addConsultation } = useAppStore();
  const { user } = useAuthStore();
  const [selectedType, setSelectedType] = useState<'online' | 'offline'>('online');
  const [selectedSlot, setSelectedSlot] = useState<string>('');
  
  const doctor = doctors.find(d => d.id === doctorId);

  if (!doctor) {
    return (
      <View style={styles.container}>
        <AppHeader title="Book Consultation" showBack onBackPress={() => navigation.goBack()} />
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Doctor not found</Text>
        </View>
      </View>
    );
  }

  const handleConfirmBooking = () => {
    if (!selectedSlot) {
      Alert.alert('Error', 'Please select a time slot');
      return;
    }

    const consultation = {
      id: Date.now().toString(),
      doctorId,
      patientId: user?.id || '1',
      type: selectedType,
      status: 'requested' as const,
      scheduledTime: selectedSlot,
    };

    addConsultation(consultation);
    navigation.navigate('ConsultationStatus', { consultationId: consultation.id });
  };

  const consultationFee = selectedType === 'online' ? doctor.consultationFee : doctor.consultationFee + 100;

  return (
    <View style={styles.container}>
      <AppHeader 
        title="Book Consultation" 
        showBack 
        onBackPress={() => navigation.goBack()} 
      />
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Doctor Info */}
        <Card style={styles.doctorCard}>
          <View style={styles.doctorHeader}>
            <View style={styles.doctorAvatar}>
              <Ionicons name="person" size={32} color={COLORS.primary} />
            </View>
            <View style={styles.doctorInfo}>
              <Text style={styles.doctorName}>{doctor.name}</Text>
              <Text style={styles.doctorSpecialization}>{doctor.specialization}</Text>
            </View>
          </View>
        </Card>

        {/* Consultation Type */}
        <Card style={styles.typeCard}>
          <Text style={styles.sectionTitle}>Select Consultation Type</Text>
          
          <TouchableOpacity
            style={[styles.typeOption, selectedType === 'online' && styles.selectedType]}
            onPress={() => setSelectedType('online')}
          >
            <View style={styles.typeIcon}>
              <Ionicons name="videocam" size={20} color={selectedType === 'online' ? COLORS.card : COLORS.primary} />
            </View>
            <View style={styles.typeInfo}>
              <Text style={[styles.typeTitle, selectedType === 'online' && styles.selectedTypeText]}>
                Online Consultation
              </Text>
              <Text style={[styles.typeDescription, selectedType === 'online' && styles.selectedTypeText]}>
                Video call consultation from home
              </Text>
            </View>
            <Text style={[styles.typePrice, selectedType === 'online' && styles.selectedTypeText]}>
              ₹{doctor.consultationFee}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.typeOption, selectedType === 'offline' && styles.selectedType]}
            onPress={() => setSelectedType('offline')}
          >
            <View style={styles.typeIcon}>
              <Ionicons name="location" size={20} color={selectedType === 'offline' ? COLORS.card : COLORS.secondary} />
            </View>
            <View style={styles.typeInfo}>
              <Text style={[styles.typeTitle, selectedType === 'offline' && styles.selectedTypeText]}>
                Clinic Visit
              </Text>
              <Text style={[styles.typeDescription, selectedType === 'offline' && styles.selectedTypeText]}>
                In-person consultation at clinic
              </Text>
            </View>
            <Text style={[styles.typePrice, selectedType === 'offline' && styles.selectedTypeText]}>
              ₹{doctor.consultationFee + 100}
            </Text>
          </TouchableOpacity>
        </Card>

        {/* Time Slots */}
        <Card style={styles.slotsCard}>
          <Text style={styles.sectionTitle}>Select Time Slot</Text>
          <Text style={styles.slotsDate}>Today, {new Date().toLocaleDateString()}</Text>
          
          <View style={styles.slotsGrid}>
            {doctor.availableSlots.map((slot, index) => (
              <TouchableOpacity
                key={index}
                style={[styles.slotButton, selectedSlot === slot && styles.selectedSlot]}
                onPress={() => setSelectedSlot(slot)}
              >
                <Text style={[styles.slotText, selectedSlot === slot && styles.selectedSlotText]}>
                  {slot}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </Card>

        {/* Booking Summary */}
        <Card style={styles.summaryCard}>
          <Text style={styles.sectionTitle}>Booking Summary</Text>
          
          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>Doctor</Text>
            <Text style={styles.summaryValue}>{doctor.name}</Text>
          </View>
          
          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>Type</Text>
            <Text style={styles.summaryValue}>
              {selectedType === 'online' ? 'Online Consultation' : 'Clinic Visit'}
            </Text>
          </View>
          
          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>Date & Time</Text>
            <Text style={styles.summaryValue}>
              {selectedSlot ? `Today, ${selectedSlot}` : 'Not selected'}
            </Text>
          </View>
          
          <View style={[styles.summaryItem, styles.totalItem]}>
            <Text style={styles.totalLabel}>Total Amount</Text>
            <Text style={styles.totalValue}>₹{consultationFee}</Text>
          </View>
        </Card>

        {/* Confirm Button */}
        <PrimaryButton
          title="Confirm Booking"
          onPress={handleConfirmBooking}
          disabled={!selectedSlot}
          style={styles.confirmButton}
        />
      </ScrollView>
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
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: FONT_SIZES.lg,
    color: COLORS.error,
  },
  doctorCard: {
    marginBottom: SPACING.md,
  },
  doctorHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  doctorAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: `${COLORS.primary}20`,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  doctorInfo: {
    flex: 1,
  },
  doctorName: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  doctorSpecialization: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.primary,
    marginTop: SPACING.xs,
  },
  typeCard: {
    marginBottom: SPACING.md,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
  },
  typeOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: SPACING.sm,
  },
  selectedType: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  typeIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: `${COLORS.primary}20`,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  typeInfo: {
    flex: 1,
  },
  typeTitle: {
    fontSize: FONT_SIZES.md,
    fontWeight: '500',
    color: COLORS.textPrimary,
  },
  typeDescription: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textMuted,
    marginTop: SPACING.xs,
  },
  typePrice: {
    fontSize: FONT_SIZES.lg,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  selectedTypeText: {
    color: COLORS.card,
  },
  slotsCard: {
    marginBottom: SPACING.md,
  },
  slotsDate: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textMuted,
    marginBottom: SPACING.md,
  },
  slotsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  slotButton: {
    backgroundColor: COLORS.card,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  selectedSlot: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  slotText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textPrimary,
    fontWeight: '500',
  },
  selectedSlotText: {
    color: COLORS.card,
  },
  summaryCard: {
    marginBottom: SPACING.md,
  },
  summaryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  summaryLabel: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textMuted,
  },
  summaryValue: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textPrimary,
    fontWeight: '500',
  },
  totalItem: {
    borderBottomWidth: 0,
    paddingTop: SPACING.md,
  },
  totalLabel: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  totalValue: {
    fontSize: FONT_SIZES.lg,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  confirmButton: {
    marginBottom: SPACING.lg,
  },
});

export default ConsultationRequestScreen;