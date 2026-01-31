import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Switch } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { OnboardingStackParamList } from '../../navigation/types';
import { AppHeader } from '../../components/ui/AppHeader';
import { PrimaryButton } from '../../components/ui/PrimaryButton';
import { Card } from '../../components/ui/Card';
import { COLORS, SPACING, FONT_SIZES } from '../../utils/theme';

type TermsScreenNavigationProp = StackNavigationProp<OnboardingStackParamList, 'Terms'>;

interface Props {
  navigation: TermsScreenNavigationProp;
}

const TermsScreen: React.FC<Props> = ({ navigation }) => {
  const [accepted, setAccepted] = useState(false);

  const handleContinue = () => {
    navigation.navigate('EmergencyContact');
  };

  return (
    <View style={styles.container}>
      <AppHeader title="Terms & Conditions" />
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Card style={styles.termsCard}>
          <Text style={styles.title}>Terms & Conditions</Text>
          
          <ScrollView style={styles.termsContent} nestedScrollEnabled>
            <Text style={styles.termsText}>
              <Text style={styles.sectionTitle}>1. Acceptance of Terms{'\n'}</Text>
              By using this healthcare application, you agree to be bound by these terms and conditions.
              {'\n\n'}
              
              <Text style={styles.sectionTitle}>2. Medical Disclaimer{'\n'}</Text>
              This app is for informational purposes only and does not replace professional medical advice. Always consult with qualified healthcare providers.
              {'\n\n'}
              
              <Text style={styles.sectionTitle}>3. Emergency Services{'\n'}</Text>
              While we provide SOS features, this app should not be your only means of emergency communication. Always call local emergency services (911, 108, etc.) in critical situations.
              {'\n\n'}
              
              <Text style={styles.sectionTitle}>4. Privacy Policy{'\n'}</Text>
              We collect and process your health data in accordance with applicable privacy laws. Your data is encrypted and stored securely.
              {'\n\n'}
              
              <Text style={styles.sectionTitle}>5. Limitation of Liability{'\n'}</Text>
              The app providers are not liable for any damages arising from the use of this application.
              {'\n\n'}
              
              <Text style={styles.sectionTitle}>6. Data Usage{'\n'}</Text>
              Your medical data may be shared with healthcare providers you choose to consult through this platform.
            </Text>
          </ScrollView>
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
              I have read and agree to the Terms & Conditions and Privacy Policy
            </Text>
          </View>
        </Card>

        <PrimaryButton
          title="Accept & Continue"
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
  termsCard: {
    marginBottom: SPACING.md,
    maxHeight: 400,
  },
  title: {
    fontSize: FONT_SIZES.xl,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
  },
  termsContent: {
    flex: 1,
  },
  termsText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textMuted,
    lineHeight: 20,
  },
  sectionTitle: {
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  acceptanceCard: {
    marginBottom: SPACING.lg,
  },
  acceptanceRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  acceptanceText: {
    flex: 1,
    fontSize: FONT_SIZES.sm,
    color: COLORS.textPrimary,
    marginLeft: SPACING.md,
  },
  continueButton: {
    marginBottom: SPACING.lg,
  },
});

export default TermsScreen;