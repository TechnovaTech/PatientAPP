import React, { useState } from 'react';
import { View, Text, StyleSheet, Switch, ScrollView } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { OnboardingStackParamList } from '../../navigation/types';
import { AppHeader } from '../../components/ui/AppHeader';
import { PrimaryButton } from '../../components/ui/PrimaryButton';
import { Card } from '../../components/ui/Card';
import { COLORS, SPACING, FONT_SIZES } from '../../utils/theme';

type PermissionsScreenNavigationProp = StackNavigationProp<OnboardingStackParamList, 'Permissions'>;

interface Props {
  navigation: PermissionsScreenNavigationProp;
}

interface Permission {
  id: string;
  title: string;
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
  required: boolean;
}

const permissions: Permission[] = [
  {
    id: 'microphone',
    title: 'Microphone',
    description: 'Required for voice-triggered SOS and video consultations',
    icon: 'mic',
    required: true,
  },
  {
    id: 'location',
    title: 'Location',
    description: 'Required for emergency services and nearby doctor search',
    icon: 'location',
    required: true,
  },
  {
    id: 'motion',
    title: 'Motion Sensors',
    description: 'Required for fall detection and emergency alerts',
    icon: 'fitness',
    required: true,
  },
];

const PermissionsScreen: React.FC<Props> = ({ navigation }) => {
  const [permissionStates, setPermissionStates] = useState<Record<string, boolean>>({
    microphone: false,
    location: false,
    motion: false,
  });

  const togglePermission = (id: string) => {
    setPermissionStates(prev => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const allRequiredPermissionsGranted = permissions
    .filter(p => p.required)
    .every(p => permissionStates[p.id]);

  const handleContinue = () => {
    navigation.navigate('Terms');
  };

  return (
    <View style={styles.container}>
      <AppHeader title="Permissions" />
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Card style={styles.infoCard}>
          <Text style={styles.title}>App Permissions</Text>
          <Text style={styles.subtitle}>
            We need these permissions to provide you with the best healthcare experience
          </Text>
        </Card>

        {permissions.map((permission) => (
          <Card key={permission.id} style={styles.permissionCard}>
            <View style={styles.permissionHeader}>
              <View style={styles.permissionInfo}>
                <View style={styles.iconContainer}>
                  <Ionicons 
                    name={permission.icon} 
                    size={24} 
                    color={COLORS.primary} 
                  />
                </View>
                <View style={styles.permissionText}>
                  <Text style={styles.permissionTitle}>
                    {permission.title}
                    {permission.required && <Text style={styles.required}> *</Text>}
                  </Text>
                  <Text style={styles.permissionDescription}>
                    {permission.description}
                  </Text>
                </View>
              </View>
              <Switch
                value={permissionStates[permission.id]}
                onValueChange={() => togglePermission(permission.id)}
                trackColor={{ false: COLORS.border, true: COLORS.primary }}
                thumbColor={COLORS.card}
              />
            </View>
          </Card>
        ))}

        <Card style={styles.noteCard}>
          <Text style={styles.noteTitle}>📱 Note</Text>
          <Text style={styles.noteText}>
            These are mock permission toggles. In a real app, you would request actual device permissions.
          </Text>
        </Card>

        <PrimaryButton
          title="Continue"
          onPress={handleContinue}
          disabled={!allRequiredPermissionsGranted}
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
  infoCard: {
    marginBottom: SPACING.md,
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
  },
  permissionCard: {
    marginBottom: SPACING.md,
  },
  permissionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  permissionInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: `${COLORS.primary}20`,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  permissionText: {
    flex: 1,
  },
  permissionTitle: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },
  required: {
    color: COLORS.error,
  },
  permissionDescription: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textMuted,
  },
  noteCard: {
    backgroundColor: `${COLORS.warning}10`,
    borderColor: COLORS.warning,
    borderWidth: 1,
    marginBottom: SPACING.lg,
  },
  noteTitle: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },
  noteText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textMuted,
  },
  continueButton: {
    marginBottom: SPACING.lg,
  },
});

export default PermissionsScreen;