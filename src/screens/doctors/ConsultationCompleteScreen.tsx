import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { DoctorStackParamList } from '../../navigation/types';
import { AppHeader } from '../../components/ui/AppHeader';
import { Card } from '../../components/ui/Card';
import { PrimaryButton } from '../../components/ui/PrimaryButton';
import { useAppStore } from '../../store/appStore';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS } from '../../utils/theme';

type ConsultationCompleteScreenNavigationProp = StackNavigationProp<DoctorStackParamList, 'ConsultationComplete'>;
type ConsultationCompleteScreenRouteProp = RouteProp<DoctorStackParamList, 'ConsultationComplete'>;

interface Props {
  navigation: ConsultationCompleteScreenNavigationProp;
  route: ConsultationCompleteScreenRouteProp;
}

const ConsultationCompleteScreen: React.FC<Props> = ({ navigation, route }) => {
  const { consultationId } = route.params;
  const { consultations, doctors } = useAppStore();
  
  const consultation = consultations.find(c => c.id === consultationId);
  const doctor = consultation ? doctors.find(d => d.id === consultation.doctorId) : null;

  const handleBackToHome = () => {
    navigation.navigate('DoctorList');
  };

  const formatDuration = (seconds?: number) => {
    if (!seconds) return '00:00';
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  if (!consultation || !doctor) {
    return (
      <View style={styles.container}>
        <AppHeader title="Consultation Complete" />
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Consultation not found</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <AppHeader title="Consultation Complete" />
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Success Header */}
        <Card style={styles.successCard}>
          <View style={styles.successIcon}>
            <Ionicons name="checkmark-circle" size={80} color={COLORS.success} />
          </View>
          <Text style={styles.successTitle}>Consultation Completed!</Text>
          <Text style={styles.successSubtitle}>
            Thank you for using our healthcare service
          </Text>
        </Card>

        {/* Consultation Summary */}
        <Card style={styles.summaryCard}>
          <Text style={styles.sectionTitle}>Consultation Summary</Text>
          
          <View style={styles.summaryItem}>
            <View style={styles.summaryIcon}>
              <Ionicons name="person" size={16} color={COLORS.primary} />
            </View>
            <View style={styles.summaryInfo}>
              <Text style={styles.summaryLabel}>Doctor</Text>
              <Text style={styles.summaryValue}>{doctor.name}</Text>
            </View>
          </View>
          
          <View style={styles.summaryItem}>
            <View style={styles.summaryIcon}>
              <Ionicons name="medical" size={16} color={COLORS.primary} />
            </View>
            <View style={styles.summaryInfo}>
              <Text style={styles.summaryLabel}>Specialization</Text>
              <Text style={styles.summaryValue}>{doctor.specialization}</Text>
            </View>
          </View>
          
          <View style={styles.summaryItem}>
            <View style={styles.summaryIcon}>
              <Ionicons name="calendar" size={16} color={COLORS.primary} />
            </View>
            <View style={styles.summaryInfo}>
              <Text style={styles.summaryLabel}>Date & Time</Text>
              <Text style={styles.summaryValue}>
                Today, {consultation.scheduledTime}
              </Text>
            </View>
          </View>
          
          <View style={styles.summaryItem}>
            <View style={styles.summaryIcon}>
              <Ionicons name="time" size={16} color={COLORS.primary} />
            </View>
            <View style={styles.summaryInfo}>
              <Text style={styles.summaryLabel}>Duration</Text>
              <Text style={styles.summaryValue}>
                {formatDuration(consultation.duration)}
              </Text>
            </View>
          </View>
          
          <View style={styles.summaryItem}>
            <View style={styles.summaryIcon}>
              <Ionicons name={consultation.type === 'online' ? 'videocam' : 'location'} size={16} color={COLORS.primary} />
            </View>
            <View style={styles.summaryInfo}>
              <Text style={styles.summaryLabel}>Type</Text>
              <Text style={styles.summaryValue}>
                {consultation.type === 'online' ? 'Online Consultation' : 'Clinic Visit'}
              </Text>
            </View>
          </View>
        </Card>

        {/* Prescription & Notes */}
        <Card style={styles.prescriptionCard}>
          <Text style={styles.sectionTitle}>Prescription & Notes</Text>
          
          <View style={styles.prescriptionContent}>
            <View style={styles.prescriptionIcon}>
              <Ionicons name="document-text" size={24} color={COLORS.secondary} />
            </View>
            <View style={styles.prescriptionInfo}>
              <Text style={styles.prescriptionTitle}>Digital Prescription</Text>
              <Text style={styles.prescriptionDescription}>
                Your prescription has been generated and saved to your medical records
              </Text>
            </View>
          </View>
          
          <View style={styles.notesSection}>
            <Text style={styles.notesTitle}>Doctor's Notes:</Text>
            <Text style={styles.notesText}>
              Patient consulted for general health checkup. Vital signs are normal. 
              Recommended regular exercise and balanced diet. Follow-up in 3 months if needed.
            </Text>
          </View>
        </Card>

        {/* Next Steps */}
        <Card style={styles.nextStepsCard}>
          <Text style={styles.sectionTitle}>Next Steps</Text>
          
          <View style={styles.stepItem}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>1</Text>
            </View>
            <Text style={styles.stepText}>
              Your prescription is available in Medical Records
            </Text>
          </View>
          
          <View style={styles.stepItem}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>2</Text>
            </View>
            <Text style={styles.stepText}>
              Follow the prescribed medication schedule
            </Text>
          </View>
          
          <View style={styles.stepItem}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>3</Text>
            </View>
            <Text style={styles.stepText}>
              Book a follow-up if symptoms persist
            </Text>
          </View>
        </Card>

        {/* Rating Section */}
        <Card style={styles.ratingCard}>
          <Text style={styles.sectionTitle}>Rate Your Experience</Text>
          <Text style={styles.ratingSubtitle}>
            How was your consultation with Dr. {doctor.name.split(' ')[1]}?
          </Text>
          
          <View style={styles.starsContainer}>
            {[1, 2, 3, 4, 5].map((star) => (
              <Ionicons
                key={star}
                name="star"
                size={32}
                color={COLORS.warning}
                style={styles.star}
              />
            ))}
          </View>
          
          <PrimaryButton
            title="Submit Rating"
            onPress={() => {}}
            variant="outline"
            size="small"
            style={styles.ratingButton}
          />
        </Card>

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <PrimaryButton
            title="View Prescription"
            onPress={() => {}}
            variant="outline"
            style={styles.actionButton}
          />
          
          <PrimaryButton
            title="Book Another Consultation"
            onPress={() => navigation.navigate('DoctorList')}
            style={styles.actionButton}
          />
        </View>

        <PrimaryButton
          title="Back to Home"
          onPress={handleBackToHome}
          variant="secondary"
          style={styles.homeButton}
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
  successCard: {
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  successIcon: {
    marginBottom: SPACING.md,
  },
  successTitle: {
    fontSize: FONT_SIZES.xl,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
  },
  successSubtitle: {
    fontSize: FONT_SIZES.md,
    color: COLORS.textMuted,
    textAlign: 'center',
  },
  summaryCard: {
    marginBottom: SPACING.md,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
  },
  summaryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  summaryIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: `${COLORS.primary}20`,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  summaryInfo: {
    flex: 1,
  },
  summaryLabel: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textMuted,
  },
  summaryValue: {
    fontSize: FONT_SIZES.md,
    color: COLORS.textPrimary,
    fontWeight: '500',
    marginTop: SPACING.xs,
  },
  prescriptionCard: {
    marginBottom: SPACING.md,
  },
  prescriptionContent: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  prescriptionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: `${COLORS.secondary}20`,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  prescriptionInfo: {
    flex: 1,
  },
  prescriptionTitle: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  prescriptionDescription: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textMuted,
    marginTop: SPACING.xs,
  },
  notesSection: {
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: SPACING.md,
  },
  notesTitle: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
  },
  notesText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textMuted,
    lineHeight: 20,
  },
  nextStepsCard: {
    marginBottom: SPACING.md,
  },
  stepItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: SPACING.md,
  },
  stepNumber: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  stepNumberText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.card,
    fontWeight: '600',
  },
  stepText: {
    flex: 1,
    fontSize: FONT_SIZES.sm,
    color: COLORS.textMuted,
    lineHeight: 20,
  },
  ratingCard: {
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  ratingSubtitle: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textMuted,
    textAlign: 'center',
    marginBottom: SPACING.md,
  },
  starsContainer: {
    flexDirection: 'row',
    marginBottom: SPACING.md,
  },
  star: {
    marginHorizontal: SPACING.xs,
  },
  ratingButton: {
    paddingHorizontal: SPACING.xl,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  actionButton: {
    flex: 1,
  },
  homeButton: {
    marginBottom: SPACING.lg,
  },
});

export default ConsultationCompleteScreen;