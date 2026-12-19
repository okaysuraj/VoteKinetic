import { useState } from 'react';
import { StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native';
import { BORDER, COLORS, FONTS, RADIUS } from '../../theme';
import { Search } from 'lucide-react-native';

export interface TextFieldProps extends TextInputProps {
  label?: string;
  error?: string;
  helperText?: string;
}

export function TextField({ label, error, helperText, style, onFocus, onBlur, ...props }: TextFieldProps) {
  const [focused, setFocused] = useState(false);
  return (
    <View style={styles.container}>
      {!!label && <Text style={styles.label}>{label}</Text>}
      <View>
        {!label && (
          <View pointerEvents="none" style={styles.searchIcon}>
            <Search size={18} color={COLORS.inkSecondary} />
          </View>
        )}
        <TextInput
          {...props}
          accessibilityLabel={props.accessibilityLabel || label}
          placeholderTextColor={COLORS.inkMuted}
          selectionColor={COLORS.civicBlue}
          onFocus={event => {
            setFocused(true);
            onFocus?.(event);
          }}
          onBlur={event => {
            setFocused(false);
            onBlur?.(event);
          }}
          style={[
            styles.input,
            !label && styles.search,
            focused && styles.focused,
            !!error && styles.invalid,
            style,
          ]}
        />
      </View>
      {!!error && (
        <Text accessibilityRole="alert" accessibilityLiveRegion="polite" style={styles.error}>
          {error}
        </Text>
      )}
      {!!helperText && !error && <Text style={styles.helper}>{helperText}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { width: '100%', gap: 6 },
  label: {
    ...FONTS.monoBold,
    fontSize: 11,
    lineHeight: 15,
    letterSpacing: 0.7,
    textTransform: 'uppercase',
    color: COLORS.ink,
  },
  input: {
    ...FONTS.sans,
    minHeight: 50,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: COLORS.ink,
    backgroundColor: COLORS.paper,
    borderWidth: BORDER.width,
    borderColor: COLORS.wire,
    borderRadius: RADIUS.control,
  },
  focused: {
    borderColor: COLORS.civicBlue,
    backgroundColor: COLORS.paper,
  },
  search: {
    backgroundColor: COLORS.paper,
    paddingLeft: 42,
  },
  searchIcon: { position: 'absolute', left: 14, top: 16, zIndex: 1 },
  invalid: { borderColor: COLORS.civicRed, backgroundColor: COLORS.redTint },
  error: { ...FONTS.sansMedium, fontSize: 12, lineHeight: 17, color: COLORS.civicRed },
  helper: { ...FONTS.sans, fontSize: 12, lineHeight: 17, color: COLORS.inkSecondary },
});
