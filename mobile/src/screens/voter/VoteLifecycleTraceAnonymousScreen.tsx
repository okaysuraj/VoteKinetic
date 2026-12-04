import { goBack } from '../../navigation/helpers';
import { useState } from 'react';
import { Alert, Text, View } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import * as Clipboard from 'expo-clipboard';
import { Copy, LockKeyhole } from 'lucide-react-native';
import { Screen } from '../../components/ui/Screen';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { EmptyState } from '../../components/ui/EmptyState';
import { COLORS, FONTS, TYPE } from '../../theme';

export function VoteLifecycleTraceAnonymousScreen() {
  const navigation = useNavigation<any>();
  const { params } = useRoute<any>();
  const receipt = params?.receipt;
  const [copied, setCopied] = useState(false);
  return <Screen title="About your receipt" subtitle="Keep a record of your participation." onBack={() => goBack(navigation)}>
    {!receipt ? <EmptyState title="No receipt provided" message="Open this page from your voting receipt." action="Go back" onAction={() => goBack(navigation)} /> : <>
      <Card title="Your reference">
        <Text selectable style={{ ...FONTS.mono, fontSize: 13, lineHeight: 22, color: COLORS.ink, padding: 16, borderRadius: 12, backgroundColor: COLORS.canvas }}>{receipt}</Text>
        <View style={{ height: 16 }} /><Button variant="secondary" iconLeft={<Copy size={18} color={COLORS.civicBlue} />} onPress={async () => {
          try { await Clipboard.setStringAsync(receipt); setCopied(true); }
          catch { Alert.alert('Couldn’t copy receipt', 'Please try again.'); }
        }}>{copied ? 'Receipt copied' : 'Copy receipt'}</Button>
      </Card>
      <Card title="What to keep">
        <Text style={TYPE.body}>This is the reference returned when you submitted your ballot. Save it with the name of your election.</Text>
        <Text style={[TYPE.secondary, { marginTop: 12 }]}>If you have questions about your submission, share this reference with your election administrator. Automatic receipt lookup isn’t available in this app yet.</Text>
      </Card>
      <View style={{ flexDirection: 'row', gap: 10, paddingHorizontal: 4 }}><LockKeyhole size={20} color={COLORS.civicBlue} />
        <Text style={[TYPE.secondary, { flex: 1 }]}>The reference does not contain your candidate selection.</Text></View>
    </>}
  </Screen>;
}
