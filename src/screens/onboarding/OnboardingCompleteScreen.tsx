import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { OnboardingStackParamList } from '../../navigation/types';
import { PrimaryButton } from '../../components/ui/PrimaryButton';
import { useAuthStore } from '../../store/authStore';
import { COLORS, SPACING, FONT_SIZES } from '../../utils/theme';

type OnboardingCompleteScreenNavigationProp = StackNavigationProp<OnboardingStackParamList, 'OnboardingComplete'>;

interface Props {
  navigation: OnboardingCompleteScreenNavigationProp;
}

const OnboardingCompleteScreen: React.FC<Props> = ({ navigation }) => {
  const { completeOnboarding } = useAuthStore();

  const handleGetStarted = () => {
    completeOnboarding();
  };

  return (
    <LinearGradient
      colors={[COLORS.primary, COLORS.secondary]}
      style={styles.container}
    >
      <View style={styles.content}>
        <View style={styles.successContainer}>
          <View style={styles.checkmarkContainer}>
            <Ionicons name="checkmark-circle" size={120} color={COLORS.card} />
          </View>
          
          <Text style={styles.title}>Setup Complete!</Text>
          <Text style={styles.subtitle}>
            Your account has been successfully created and verified.
          </Text>
        </View>

        <View style={styles.featuresContainer}>
          <View style={styles.feature}>
            <Ionicons name="medical" size={24} color={COLORS.card} />
            <Text style={styles.featureText}>Consult with doctors</Text>
          </View>
          
          <View style={styles.feature}>
            <Ionicons name="warning" size={24} color={COLORS.card} />
            <Text style={styles.featureText}>Emergency SOS system</Text>
          </View>
          
          <View style={styles.feature}>
            <Ionicons name="document-text" size={24} color={COLORS.card} />
            <Text style={styles.featureText}>Manage medical records</Text>
          </View>
        </View>

        <PrimaryButton
          title="Get Started"
          onPress={handleGetStarted}
          variant="secondary"
          style={styles.getStartedButton}
        />
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.xxl,
  },
  successContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkmarkContainer: {
    marginBottom: SPACING.xl,
  },
  title: {
    fontSize: FONT_SIZES.xxxl,
    fontWeight: 'bold',
    color: COLORS.card,
    marginBottom: SPACING.md,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: FONT_SIZES.lg,
    color: COLORS.card,
    opacity: 0.9,
    textAlign: 'center',
    lineHeight: 24,
  },
  featuresContainer: {
    gap: SPACING.md,
    marginBottom: SPACING.xl,
  },
  feature: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    padding: SPACING.md,
    borderRadius: 12,
  },
  featureText: {
    fontSize: FONT_SIZES.md,
    color: COLORS.card,
    marginLeft: SPACING.md,
    fontWeight: '500',
  },
  getStartedButton: {
    width: '100%',
  },
});

export default OnboardingCompleteScreen;