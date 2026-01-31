import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Card } from '../../components/ui/Card';
import { PrimaryButton } from '../../components/ui/PrimaryButton';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS } from '../../utils/theme';

const SOSScreen: React.FC = () => {
  const [sosActive, setSosActive] = useState(false);
  const [fallDetection, setFallDetection] = useState(true);
  const [voiceActivation, setVoiceActivation] = useState(true);

  const emergencyContacts = [
    { id: '1', name: 'John Doe', relation: 'Father', phone: '+1 234 567 8900', verified: true },
    { id: '2', name: 'Jane Smith', relation: 'Mother', phone: '+1 234 567 8901', verified: true },
    { id: '3', name: 'Emergency Services', relation: 'Hospital', phone: '911', verified: true },
  ];

  const handleEmergencySOS = () => {
    Alert.alert(
      'Emergency SOS',
      'Are you sure you want to trigger emergency SOS? This will notify all your emergency contacts.',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Confirm', 
          style: 'destructive',
          onPress: () => {
            setSosActive(true);
            // Simulate emergency notification
            setTimeout(() => {
              Alert.alert('SOS Activated', 'Emergency contacts have been notified!');
              setSosActive(false);
            }, 3000);
          }
        }
      ]
    );
  };

  const handleQuickCall = (contact: any) => {
    Alert.alert('Calling', `Calling ${contact.name} at ${contact.phone}`);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Emergency SOS</Text>
        <View style={[styles.statusBadge, { backgroundColor: sosActive ? COLORS.error : COLORS.success }]}>
          <Text style={styles.statusText}>{sosActive ? 'ACTIVE' : 'READY'}</Text>
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Emergency SOS Button */}
        <Card style={styles.sosCard}>
          <View style={styles.sosHeader}>
            <Ionicons name="warning" size={32} color={COLORS.error} />
            <Text style={styles.sosTitle}>Emergency SOS</Text>
          </View>
          <Text style={styles.sosDescription}>
            Press and hold the button below for 3 seconds to trigger emergency SOS. 
            This will notify all your emergency contacts and share your location.
          </Text>
          <TouchableOpacity
            style={[styles.sosButton, sosActive && styles.sosButtonActive]}
            onPress={handleEmergencySOS}
            disabled={sosActive}
          >
            <Ionicons 
              name={sosActive ? "checkmark-circle" : "warning"} 
              size={40} 
              color={COLORS.card} 
            />
            <Text style={styles.sosButtonText}>
              {sosActive ? 'SOS ACTIVE' : 'SOS'}
            </Text>
          </TouchableOpacity>
        </Card>

        {/* SOS Settings */}
        <Text style={styles.sectionTitle}>SOS Settings</Text>
        <Card style={styles.settingsCard}>
          <View style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Ionicons name="body" size={24} color={COLORS.primary} />
              <View style={styles.settingText}>
                <Text style={styles.settingTitle}>Fall Detection</Text>
                <Text style={styles.settingDescription}>Automatically detect falls and trigger SOS</Text>
              </View>
            </View>
            <TouchableOpacity
              style={[styles.toggle, fallDetection && styles.toggleActive]}
              onPress={() => setFallDetection(!fallDetection)}
            >
              <View style={[styles.toggleThumb, fallDetection && styles.toggleThumbActive]} />
            </TouchableOpacity>
          </View>

          <View style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Ionicons name="mic" size={24} color={COLORS.primary} />
              <View style={styles.settingText}>
                <Text style={styles.settingTitle}>Voice Activation</Text>
                <Text style={styles.settingDescription}>Say "Emergency Help" to trigger SOS</Text>
              </View>
            </View>
            <TouchableOpacity
              style={[styles.toggle, voiceActivation && styles.toggleActive]}
              onPress={() => setVoiceActivation(!voiceActivation)}
            >
              <View style={[styles.toggleThumb, voiceActivation && styles.toggleThumbActive]} />
            </TouchableOpacity>
          </View>
        </Card>

        {/* Emergency Contacts */}
        <Text style={styles.sectionTitle}>Emergency Contacts</Text>
        {emergencyContacts.map((contact) => (
          <Card key={contact.id} style={styles.contactCard}>
            <View style={styles.contactInfo}>
              <View style={styles.contactAvatar}>
                <Ionicons name="person" size={24} color={COLORS.primary} />
              </View>
              <View style={styles.contactDetails}>
                <Text style={styles.contactName}>{contact.name}</Text>
                <Text style={styles.contactRelation}>{contact.relation}</Text>
                <Text style={styles.contactPhone}>{contact.phone}</Text>
              </View>
              {contact.verified && (
                <View style={styles.verifiedBadge}>
                  <Ionicons name="checkmark-circle" size={16} color={COLORS.success} />
                </View>
              )}
            </View>
            <TouchableOpacity
              style={styles.callButton}
              onPress={() => handleQuickCall(contact)}
            >
              <Ionicons name="call" size={20} color={COLORS.card} />
            </TouchableOpacity>
          </Card>
        ))}

        {/* Add Contact Button */}
        <PrimaryButton
          title="Add Emergency Contact"
          onPress={() => Alert.alert('Add Contact', 'Feature coming soon!')}
          style={styles.addButton}
        />

        {/* Medical Info */}
        <Text style={styles.sectionTitle}>Medical Information</Text>
        <Card style={styles.medicalCard}>
          <View style={styles.medicalHeader}>
            <Ionicons name="medical" size={24} color={COLORS.error} />
            <Text style={styles.medicalTitle}>Critical Medical Info</Text>
          </View>
          <Text style={styles.medicalInfo}>Blood Type: O+</Text>
          <Text style={styles.medicalInfo}>Allergies: Penicillin</Text>
          <Text style={styles.medicalInfo}>Conditions: Diabetes Type 2</Text>
          <TouchableOpacity style={styles.editButton}>
            <Text style={styles.editButtonText}>Edit Medical Info</Text>
          </TouchableOpacity>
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.lg,
    paddingTop: SPACING.xxl,
    backgroundColor: COLORS.card,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  headerTitle: {
    fontSize: FONT_SIZES.xl,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  statusBadge: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.sm,
  },
  statusText: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.card,
    fontWeight: '600',
  },
  content: {
    flex: 1,
    padding: SPACING.md,
  },
  sosCard: {
    alignItems: 'center',
    marginBottom: SPACING.lg,
    backgroundColor: '#FFF5F5',
    borderColor: COLORS.error,
    borderWidth: 1,
  },
  sosHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  sosTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: 'bold',
    color: COLORS.error,
    marginLeft: SPACING.sm,
  },
  sosDescription: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textMuted,
    textAlign: 'center',
    marginBottom: SPACING.lg,
    lineHeight: 20,
  },
  sosButton: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: COLORS.error,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.error,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  sosButtonActive: {
    backgroundColor: COLORS.success,
    shadowColor: COLORS.success,
  },
  sosButtonText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.card,
    fontWeight: 'bold',
    marginTop: SPACING.xs,
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
    marginTop: SPACING.lg,
  },
  settingsCard: {
    marginBottom: SPACING.md,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  settingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingText: {
    marginLeft: SPACING.md,
    flex: 1,
  },
  settingTitle: {
    fontSize: FONT_SIZES.md,
    fontWeight: '500',
    color: COLORS.textPrimary,
  },
  settingDescription: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textMuted,
    marginTop: SPACING.xs,
  },
  toggle: {
    width: 50,
    height: 30,
    borderRadius: 15,
    backgroundColor: COLORS.border,
    padding: 2,
    justifyContent: 'center',
  },
  toggleActive: {
    backgroundColor: COLORS.primary,
  },
  toggleThumb: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: COLORS.card,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 2,
  },
  toggleThumbActive: {
    alignSelf: 'flex-end',
  },
  contactCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.sm,
  },
  contactInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  contactAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  contactDetails: {
    flex: 1,
  },
  contactName: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  contactRelation: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textMuted,
    marginTop: SPACING.xs,
  },
  contactPhone: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.primary,
    marginTop: SPACING.xs,
  },
  verifiedBadge: {
    marginRight: SPACING.sm,
  },
  callButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.success,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButton: {
    marginVertical: SPACING.md,
  },
  medicalCard: {
    marginBottom: SPACING.lg,
  },
  medicalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  medicalTitle: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginLeft: SPACING.sm,
  },
  medicalInfo: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
  },
  editButton: {
    alignSelf: 'flex-start',
    marginTop: SPACING.sm,
  },
  editButtonText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.primary,
    fontWeight: '500',
  },
});

export default SOSScreen;