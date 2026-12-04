import { goBack } from '../../navigation/helpers';
import { useState } from 'react';
import { Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import * as Clipboard from 'expo-clipboard';
import { FileCheck2 } from 'lucide-react-native';
import { Screen } from '../../components/ui/Screen';
import { StatusHero } from '../../components/ui/StatusHero';
import { FormSection, Notice } from '../../components/ui/Details';
import { TextField } from '../../components/ui/TextField';
import { Button } from '../../components/ui/Button';
import { COLORS, TYPE } from '../../theme';

export function ResultVerificationInfoScreen() {
  const navigation = useNavigation<any>();
  const [receipt, setReceipt] = useState('');
  const [message, setMessage] = useState('');
  return <Screen title="About results & receipts" subtitle="Understand the record of your participation." onBack={() => goBack(navigation)}>
    <StatusHero icon={<FileCheck2 size={38} color={COLORS.civicBlue} />} title="Keep your reference." message="Your receipt is the reference returned when your ballot was submitted. It does not contain your candidate selection." />
    <Notice title="Receipt verification">Automatic receipt lookup isn’t available in this app. Your election administrator can explain how results are published and help with questions about your reference.</Notice>
    <FormSection title="Have a receipt?"><TextField label="Receipt reference" value={receipt} onChangeText={setReceipt} placeholder="Paste your reference" autoCapitalize="none" autoCorrect={false} multiline />
      <Button variant="secondary" disabled={!receipt.trim()} onPress={async () => { try { await Clipboard.setStringAsync(receipt.trim()); setMessage('Receipt reference copied.'); } catch { setMessage('Couldn’t copy the reference. Please try again.'); } }}>Copy reference</Button>
      <Text style={TYPE.caption}>Keep the election’s name with your reference when contacting your organization.</Text>
    </FormSection>
    {!!message && <Notice>{message}</Notice>}
    <Button variant="ghost" onPress={() => navigation.navigate('ElectionsList')}>Browse elections</Button>
  </Screen>;
}
