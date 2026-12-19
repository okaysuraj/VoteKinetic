import { useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { BORDER, COLORS, RADIUS, SHADOW, TYPE } from '../../theme';
import { Button, type ButtonProps } from './Button';

export function ConfirmAction({
  title,
  message,
  confirmLabel,
  onConfirm,
  destructive = true,
  ...button
}: Omit<ButtonProps, 'onPress'> & {
  title: string;
  message: string;
  confirmLabel: string;
  onConfirm: () => void;
  destructive?: boolean;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button
        {...button}
        variant={
          destructive && ['ghost', 'secondary', 'outline'].includes(button.variant || '')
            ? 'destructive'
            : button.variant
        }
        onPress={() => setOpen(true)}
      />
      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <View style={styles.overlay}>
          <Pressable accessibilityLabel="Cancel" style={StyleSheet.absoluteFill} onPress={() => setOpen(false)} />
          <ScrollView accessibilityViewIsModal style={styles.dialog} contentContainerStyle={{ padding: 22, gap: 16 }}>
            <Text accessibilityRole="header" style={TYPE.heading}>
              {title}
            </Text>
            <Text style={TYPE.secondary}>{message}</Text>
            <Button
              variant={destructive ? 'danger' : 'primary'}
              onPress={() => {
                setOpen(false);
                onConfirm();
              }}
            >
              {confirmLabel}
            </Button>
            <Button variant="secondary" onPress={() => setOpen(false)}>
              Cancel
            </Button>
          </ScrollView>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'rgba(9,9,11,0.55)',
  },
  dialog: {
    width: '100%',
    maxWidth: 400,
    maxHeight: '90%',
    flexGrow: 0,
    backgroundColor: COLORS.paper,
    borderRadius: RADIUS.card,
    borderWidth: BORDER.width,
    borderColor: COLORS.wire,
    ...SHADOW.lg,
  },
});
