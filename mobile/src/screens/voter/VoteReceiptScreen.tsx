import { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, StyleSheet, Text, View } from 'react-native';
import { useNavigation, useRoute, CommonActions } from '@react-navigation/native';
import * as Clipboard from 'expo-clipboard';
import { Check, Copy, ShieldCheck } from 'lucide-react-native';
import { Screen } from '../../components/ui/Screen';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { COLORS, FONTS, TYPE } from '../../theme';

export function VoteReceiptScreen() {
  const navigation = useNavigation<any>();
  const { params } = useRoute<any>();
  const receipt = params?.receiptHash || params?.receiptId;
  const title = params?.electionTitle || params?.title || 'Your election';
  const [copied, setCopied] = useState(false);
  const timeout = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timeout.current), []);
  const copy = async () => {
    if (!receipt) return;
    try {
      await Clipboard.setStringAsync(receipt); setCopied(true);
      AccessibilityInfo.announceForAccessibility('Receipt copied');
      clearTimeout(timeout.current); timeout.current = setTimeout(() => setCopied(false), 2000);
    } catch { AccessibilityInfo.announceForAccessibility('Could not copy receipt. Please try again.'); }
  };
  return <Screen title="Your vote is in." subtitle={title}>
    <View style={styles.success}><View style={styles.check}><Check size={38} color={COLORS.civicGreen} strokeWidth={2.5} /></View>
      <Text style={[TYPE.title, { textAlign: 'center' }]}>Thank you for taking part.</Text>
      <Text style={[TYPE.secondary, { textAlign: 'center' }]}>Your ballot has been submitted. Keep your receipt for your records.</Text>
    </View>
    <Card title="Your voting receipt">
      <Text style={[TYPE.secondary, { marginBottom: 16 }]}>Save this reference if you need to ask your organization about your submission.</Text>
      {receipt ? <Text selectable style={styles.hash}>{receipt}</Text> : <Text style={TYPE.secondary}>No receipt reference was returned. Check your voting activity for details.</Text>}
      <View style={{ height: 16 }} />
      <Button variant="secondary" disabled={!receipt} iconLeft={copied ? <Check size={18} color={COLORS.civicBlue} /> : <Copy size={18} color={COLORS.civicBlue} />} onPress={copy}>{copied ? 'Copied to clipboard' : 'Copy receipt'}</Button>
    </Card>
    <Button variant="secondary" disabled={!receipt} iconLeft={<ShieldCheck size={19} color={COLORS.civicBlue} />}
      onPress={() => navigation.navigate('VoteLifecycleTraceAnonymous', { receipt })}>About your receipt</Button>
    <Button size="lg" onPress={() => navigation.dispatch(CommonActions.reset({ index: 0, routes: [{ name: 'VoterDashboard' }] }))}>Back to overview</Button>
  </Screen>;
}
const styles = StyleSheet.create({
  success: { alignItems: 'center', paddingVertical: 16, gap: 16 },
  check: { width: 88, height: 88, borderRadius: 44, backgroundColor: COLORS.greenTint, justifyContent: 'center', alignItems: 'center', marginBottom: 8 },
  hash: { ...FONTS.mono, color: COLORS.ink, fontSize: 13, lineHeight: 22, backgroundColor: COLORS.canvas, borderRadius: 12, padding: 16 },
});
