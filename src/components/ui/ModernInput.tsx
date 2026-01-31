import React, { useState } from 'react';
import { View, TextInput, Text, StyleSheet } from 'react-native';
import { COLORS, SPACING, FONT_SIZES } from '../../utils/theme';

interface ModernInputProps {
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  keyboardType?: 'default' | 'numeric' | 'email-address';
  maxLength?: number;
}

export const ModernInput: React.FC<ModernInputProps> = ({
  placeholder,
  value,
  onChangeText,
  keyboardType = 'default',
  maxLength,
}) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{placeholder}</Text>
      <TextInput
        style={[styles.input, isFocused && styles.inputFocused]}
        value={value}
        onChangeText={onChangeText}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        keyboardType={keyboardType}
        maxLength={maxLength}
        placeholder=""
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: SPACING.xl,
  },
  label: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
  },
  input: {
    fontSize: FONT_SIZES.lg,
    color: COLORS.textPrimary,
    paddingVertical: SPACING.md,
    paddingHorizontal: 0,
    borderBottomWidth: 2,
    borderBottomColor: COLORS.border,
    backgroundColor: 'transparent',
  },
  inputFocused: {
    borderBottomColor: COLORS.primary,
  },
});