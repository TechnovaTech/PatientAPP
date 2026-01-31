import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Switch } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { OnboardingStackParamList } from '../../navigation/types';
import { AppHeader } from '../../components/ui/AppHeader';
import { PrimaryButton } from '../../components/ui/PrimaryButton';
import { Card } from '../../components/ui/Card';
import { useAuthStore } from '../../store/authStore';
import { COLORS, SPACING, FONT_SIZES } from '../../utils/theme';

type LegalDeclarationScreenNavigationProp = StackNavigationProp<OnboardingStackParamList, 'LegalDeclaration'>;

interface Props {
  navigation: LegalDeclarationScreenNavigationProp;
}

const LegalDeclarationScreen: React.FC<Props> = ({ navigation }) => {
  const [accepted, setAccepted] = useState(false);
  const { emergencyContacts } = useAuthStore();

  const handleContinue = () => {
    const contactId = emergencyContacts[0]?.id;
    if (contactId) {
      navigation.navigate('EmergencyContactOTP', { contactId });
    }
  };

  return (
    <View style={styles.container}>
      <AppHeader title="Legal Declaration" />
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Card style={styles.declarationCard}>
          <Text style={styles.title}>Legal Declaration</Text>
          
          <View style={styles.declarationContent}>
            <Text style={styles.declarationText}>
              <Text style={styles.highlight}>IMPORTANT LEGAL NOTICE{'\n\n'}</Text>
              
              In case of emergency hospital admission, the listed emergency contact agrees to bear all medical expenses incurred.
              {'\n\n'}
              
              <Text style={styles.subTitle}>This declaration includes:{'\n'}</Text>
              • Hospital admission fees{'\n'}
              • Medical treatment costs{'\n'}
              • Emergency procedures{'\n'}
              • Medication expenses{'\n'}
              • Any additional medical services{'\n\n'}
              
              <Text style={styles.subTitle}>Emergency Contact Responsibilities:{'\n'}</Text>
              • Immediate notification of emergencies{'\n'}
              • Financial responsibility for medical expenses{'\n'}
              • Decision making in case of patient incapacity{'\n'}
              • Coordination with medical professionals{'\n\n'}
              
              <Text style={styles.warning}>
                ⚠️ By proceeding, you confirm that your emergency contact has been informed and agrees to these responsibilities.
              </Text>
            </Text>
          </View>
        </Card>

        <Card style={styles.acceptanceCard}>
          <View style={styles.acceptanceRow}>
            <Switch
              value={accepted}
              onValueChange={setAccepted}
              trackColor={{ false: COLORS.border, true: COLORS.primary }}
              thumbColor={COLORS.card}
            />
            <Text style={styles.acceptanceText}>
              I confirm that my emergency contact has been informed and agrees to the legal responsibilities outlined above
            </Text>
          </View>
        </Card>

        <PrimaryButton
          title="Proceed to Verification"
          onPress={handleContinue}
          disabled={!accepted}
          style={styles.continueButton}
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
  declarationCard: {
    marginBottom: SPACING.md,
  },
  title: {
    fontSize: FONT_SIZES.xl,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
  },
  declarationContent: {
    maxHeight: 400,
  },
  declarationText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textMuted,
    lineHeight: 20,
  },
  highlight: {
    fontWeight: 'bold',
    color: COLORS.error,
    fontSize: FONT_SIZES.md,
  },
  subTitle: {
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  warning: {
    fontWeight: '600',
    color: COLORS.warning,
    backgroundColor: `${COLORS.warning}10`,
    padding: SPACING.sm,
    borderRadius: 8,
  },
  acceptanceCard: {
    marginBottom: SPACING.lg,
  },
  acceptanceRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  acceptanceText: {
    flex: 1,
    fontSize: FONT_SIZES.sm,
    color: COLORS.textPrimary,
    marginLeft: SPACING.md,
    lineHeight: 20,
  },
  continueButton: {
    marginBottom: SPACING.lg,
  },
});

export default LegalDeclarationScreen;