import React from 'react';
import { View, Text, TextInput, StyleSheet, TextInputProps } from 'react-native';
import { CIVIC_TOKENS } from '../../fonts/loadFonts';

export interface BrutalistInputProps extends TextInputProps {
  label?: string;
  error?: string;
  helperText?: string;
}

export const BrutalistInput: React.FC<BrutalistInputProps> = ({
  label,
  error,
  helperText,
  style,
  ...props
}) => {
  return (
    <View style={styles.container}>
      {label && (
        <Text style={styles.label}>{label}</Text>
      )}
      <TextInput
        style={[
          styles.input,
          error ? styles.inputError : null,
          style,
        ]}
        placeholderTextColor={CIVIC_TOKENS.inkMuted}
        {...props}
      />
      {error && (
        <Text style={styles.errorText}>{error}</Text>
      )}
      {helperText && !error && (
        <Text style={styles.helperText}>{helperText}</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    gap: 6,
  },
  label: {
    fontFamily: 'SpaceMono-Bold',
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    color: CIVIC_TOKENS.ink,
  },
  input: {
    width: '100%',
    height: 48,
    paddingHorizontal: 14,
    backgroundColor: CIVIC_TOKENS.canvas,
    borderWidth: 2,
    borderColor: CIVIC_TOKENS.ink,
    color: CIVIC_TOKENS.ink,
    fontFamily: 'PlusJakartaSans',
    fontSize: 15,
  },
  inputError: {
    borderColor: CIVIC_TOKENS.civicRed,
    backgroundColor: '#FFF5F5',
  },
  errorText: {
    fontFamily: 'SpaceMono',
    fontSize: 11,
    color: CIVIC_TOKENS.civicRed,
  },
  helperText: {
    fontFamily: 'SpaceMono',
    fontSize: 10,
    color: CIVIC_TOKENS.inkMuted,
  },
});
