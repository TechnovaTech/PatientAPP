import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { DoctorStackParamList } from '../../navigation/types';
import { AppHeader } from '../../components/ui/AppHeader';
import { Card } from '../../components/ui/Card';
import { PrimaryButton } from '../../components/ui/PrimaryButton';
import { useAppStore } from '../../store/appStore';
import { COLORS, SPACING, FONT_SIZES } from '../../utils/theme';

type ConsultationStatusScreenNavigationProp = StackNavigationProp<DoctorStackParamList, 'ConsultationStatus'>;
type ConsultationStatusScreenRouteProp = RouteProp<DoctorStackParamList, 'ConsultationStatus'>;

interface Props {
  navigation: ConsultationStatusScreenNavigationProp;
  route: ConsultationStatusScreenRouteProp;
}

const ConsultationStatusScreen: React.FC<Props> = ({ navigation, route }) => {
  const { consultationId } = route.params;
  const { consultations, doctors, updateConsultation } = useAppStore();
  
  const consultation = consultations.find(c => c.id === consultationId);
  const doctor = consultation ? doctors.find(d => d.id === consultation.doctorId) : null;

  useEffect(() => {
    // Simulate doctor accepting the consultation after 3 seconds
    const timer = setTimeout(() => {
      if (consultation?.status === 'requested') {
        updateConsultation(consultationId, { status: 'accepted' });
      }
    }, 3000);

    return () => clearTimeout(timer);
  }, [consultation?.status, consultationId, updateConsultation]);

  if (!consultation || !doctor) {
    return (
      <View style={styles.container}>
        <AppHeader title="Consultation Status" showBack onBackPress={() => navigation.goBack()} />
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Consultation not found</Text>
        </View>
      </View>
    );
  }

  const handleJoinCall = () => {
    navigation.navigate('VideoCall', { consultationId });
  };

  const getStatusIcon = () => {
    switch (consultation.status) {
      case 'requested': return 'time';
      case 'accepted': return 'checkmark-circle';
      case 'completed': return 'checkmark-done-circle';
      case 'cancelled': return 'close-circle';
      default: return 'time';
    }
  };

  const getStatusColor = () => {
    switch (consultation.status) {
      case 'requested': return COLORS.warning;
      case 'accepted': return COLORS.success;
      case 'completed': return COLORS.primary;
      case 'cancelled': return COLORS.error;
      default: return COLORS.warning;
    }
  };

  const getStatusText = () => {
    switch (consultation.status) {
      case 'requested': return 'Waiting for doctor confirmation';
      case 'accepted': return 'Consultation confirmed';
      case 'completed': return 'Consultation completed';
      case 'cancelled': return 'Consultation cancelled';
      default: return 'Unknown status';
    }
  };

  return (
    <View style={styles.container}>
      <AppHeader 
        title="Consultation Status" 
        showBack 
        onBackPress={() => navigation.goBack()} 
      />
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Status Card */}
        <Card style={styles.statusCard}>
          <View style={styles.statusHeader}>
            <View style={[styles.statusIcon, { backgroundColor: `${getStatusColor()}20` }]}>
              <Ionicons name={getStatusIcon() as any} size={32} color={getStatusColor()} />
            </View>
            <Text style={styles.statusTitle}>{getStatusText()}</Text>
          </View>
          
          {consultation.status === 'requested' && (
            <Text style={styles.statusDescription}>
              Your consultation request has been sent to the doctor. You will be notified once confirmed.
            </Text>
          )}
          
          {consultation.status === 'accepted' && (
            <Text style={styles.statusDescription}>
              Great! Your consultation has been confirmed. You can join the call at the scheduled time.
            </Text>
          )}
        </Card>

        {/* Consultation Details */}
        <Card style={styles.detailsCard}>
          <Text style={styles.sectionTitle}>Consultation Details</Text>
          
          <View style={styles.detailItem}>
            <View style={styles.detailIcon}>
              <Ionicons name="person" size={16} color={COLORS.primary} />
            </View>
            <View style={styles.detailInfo}>
              <Text style={styles.detailLabel}>Doctor</Text>
              <Text style={styles.detailValue}>{doctor.name}</Text>
            </View>
          </View>
          
          <View style={styles.detailItem}>
            <View style={styles.detailIcon}>
              <Ionicons name="medical" size={16} color={COLORS.primary} />
            </View>
            <View style={styles.detailInfo}>
              <Text style={styles.detailLabel}>Specialization</Text>
              <Text style={styles.detailValue}>{doctor.specialization}</Text>
            </View>
          </View>
          
          <View style={styles.detailItem}>
            <View style={styles.detailIcon}>
              <Ionicons name={consultation.type === 'online' ? 'videocam' : 'location'} size={16} color={COLORS.primary} />
            </View>
            <View style={styles.detailInfo}>
              <Text style={styles.detailLabel}>Type</Text>
              <Text style={styles.detailValue}>
                {consultation.type === 'online' ? 'Online Consultation' : 'Clinic Visit'}
              </Text>
            </View>
          </View>
          
          <View style={styles.detailItem}>
            <View style={styles.detailIcon}>
              <Ionicons name="time" size={16} color={COLORS.primary} />
            </View>
            <View style={styles.detailInfo}>
              <Text style={styles.detailLabel}>Scheduled Time</Text>
              <Text style={styles.detailValue}>Today, {consultation.scheduledTime}</Text>
            </View>
          </View>
        </Card>

        {/* Action Buttons */}
        {consultation.status === 'accepted' && consultation.type === 'online' && (
          <PrimaryButton
            title="Join Video Call"
            onPress={handleJoinCall}
            style={styles.actionButton}
          />
        )}
        
        {consultation.status === 'accepted' && consultation.type === 'offline' && (
          <Card style={styles.clinicCard}>
            <Text style={styles.clinicTitle}>Clinic Address</Text>
            <Text style={styles.clinicAddress}>{doctor.clinicAddress}</Text>
            <PrimaryButton
              title="Get Directions"
              onPress={() => {}}
              variant="outline"
              style={styles.directionsButton}
            />
          </Card>
        )}

        {/* Timeline */}
        <Card style={styles.timelineCard}>
          <Text style={styles.sectionTitle}>Timeline</Text>
          
          <View style={styles.timelineItem}>
            <View style={[styles.timelineIcon, styles.completedIcon]}>
              <Ionicons name="checkmark" size={12} color={COLORS.card} />
            </View>
            <View style={styles.timelineContent}>
              <Text style={styles.timelineTitle}>Consultation Requested</Text>
              <Text style={styles.timelineTime}>Just now</Text>
            </View>
          </View>
          
          <View style={styles.timelineItem}>
            <View style={[
              styles.timelineIcon, 
              consultation.status !== 'requested' ? styles.completedIcon : styles.pendingIcon
            ]}>
              {consultation.status !== 'requested' ? (
                <Ionicons name="checkmark" size={12} color={COLORS.card} />
              ) : (
                <View style={styles.pendingDot} />
              )}
            </View>
            <View style={styles.timelineContent}>
              <Text style={styles.timelineTitle}>Doctor Confirmation</Text>
              <Text style={styles.timelineTime}>
                {consultation.status !== 'requested' ? 'Confirmed' : 'Pending'}
              </Text>
            </View>
          </View>
          
          <View style={styles.timelineItem}>
            <View style={styles.pendingIcon}>
              <View style={styles.pendingDot} />
            </View>
            <View style={styles.timelineContent}>
              <Text style={styles.timelineTitle}>Consultation</Text>
              <Text style={styles.timelineTime}>Today, {consultation.scheduledTime}</Text>
            </View>
          </View>
        </Card>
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
  statusCard: {
    marginBottom: SPACING.md,
    alignItems: 'center',
  },
  statusHeader: {
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  statusIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.md,
  },
  statusTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '600',
    color: COLORS.textPrimary,
    textAlign: 'center',
  },
  statusDescription: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textMuted,
    textAlign: 'center',
    lineHeight: 20,
  },
  detailsCard: {
    marginBottom: SPACING.md,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  detailIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: `${COLORS.primary}20`,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  detailInfo: {
    flex: 1,
  },
  detailLabel: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textMuted,
  },
  detailValue: {
    fontSize: FONT_SIZES.md,
    color: COLORS.textPrimary,
    fontWeight: '500',
    marginTop: SPACING.xs,
  },
  actionButton: {
    marginBottom: SPACING.md,
  },
  clinicCard: {
    marginBottom: SPACING.md,
  },
  clinicTitle: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
  },
  clinicAddress: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textMuted,
    marginBottom: SPACING.md,
    lineHeight: 20,
  },
  directionsButton: {
    alignSelf: 'flex-start',
  },
  timelineCard: {
    marginBottom: SPACING.lg,
  },
  timelineItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  timelineIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  completedIcon: {
    backgroundColor: COLORS.success,
  },
  pendingIcon: {
    backgroundColor: COLORS.border,
  },
  pendingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.textMuted,
  },
  timelineContent: {
    flex: 1,
  },
  timelineTitle: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '500',
    color: COLORS.textPrimary,
  },
  timelineTime: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textMuted,
    marginTop: SPACING.xs,
  },
});

export default ConsultationStatusScreen;