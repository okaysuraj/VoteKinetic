import { goBack } from '../../navigation/helpers';
import { useState } from 'react';
import { Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import * as Clipboard from 'expo-clipboard';
import { CheckCircle2, Copy, FileCheck2, Search } from 'lucide-react-native';
import { voteApi } from '../../api/elections';
import { Screen } from '../../components/ui/Screen';
import { StatusHero } from '../../components/ui/StatusHero';
import { Card } from '../../components/ui/Card';
import { DetailRow, FormSection, Notice } from '../../components/ui/Details';
import { TextField } from '../../components/ui/TextField';
import { Button } from '../../components/ui/Button';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { COLORS, TYPE } from '../../theme';
import { formatDate, humanize } from '../../utils/format';

type VerificationResult = Awaited<ReturnType<typeof voteApi.verifyReceipt>>;

export function ResultVerificationInfoScreen() {
  const navigation = useNavigation<any>();
  const [receipt, setReceipt] = useState('');
  const [verifying, setVerifying] = useState(false);
  const [result, setResult] = useState<VerificationResult | null>(null);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const verify = async () => {
    const trimmed = receipt.trim();
    if (!trimmed || verifying) return;
    setVerifying(true);
    setError('');
    setMessage('');
    setResult(null);
    try {
      const data = await voteApi.verifyReceipt(trimmed);
      setResult(data);
    } catch (err: any) {
      setError(err?.message || 'Couldn’t verify this receipt. Check your connection and try again.');
    } finally {
      setVerifying(false);
    }
  };

  return (
    <Screen
      title="About results & receipts"
      subtitle="Verify your ballot receipt anonymously and understand how results are published."
      onBack={() => goBack(navigation)}
    >
      <StatusHero
        icon={<FileCheck2 size={36} color={COLORS.civicBlue} />}
        title="Verify your receipt."
        message="Enter the SHA-256 receipt returned when you submitted your ballot. Lookup is anonymous and never reveals your selection."
      />
      <FormSection title="Anonymous receipt lookup">
        <TextField
          label="Receipt reference"
          value={receipt}
          onChangeText={value => {
            setReceipt(value);
            setResult(null);
            setError('');
          }}
          placeholder="Paste your SHA-256 receipt hash"
          autoCapitalize="none"
          autoCorrect={false}
          multiline
        />
        <Button
          variant="civic"
          size="lg"
          loading={verifying}
          disabled={!receipt.trim() || verifying}
          iconLeft={<Search size={18} color={COLORS.paper} />}
          onPress={() => void verify()}
        >
          Verify receipt
        </Button>
        <Button
          variant="secondary"
          disabled={!receipt.trim()}
          iconLeft={<Copy size={17} color={COLORS.ink} />}
          onPress={async () => {
            try {
              await Clipboard.setStringAsync(receipt.trim());
              setMessage('Receipt reference copied.');
            } catch {
              setMessage('Couldn’t copy the reference. Please try again.');
            }
          }}
        >
          Copy reference
        </Button>
        <Text style={TYPE.caption}>
          No sign-in or voter identity is sent during receipt verification.
        </Text>
      </FormSection>

      {!!error && <Notice tone="error" title="Lookup failed">{error}</Notice>}
      {!!message && <Notice>{message}</Notice>}

      {result && (
        result.found ? (
          <Card
            title="Receipt verified"
            headerRight={
              <StatusBadge
                status={result.integrityVerified ? 'verified' : 'danger'}
                label={result.integrityVerified ? 'Integrity verified' : 'Check required'}
              />
            }
          >
            <View style={{ gap: 4 }}>
              <DetailRow label="Election" value={result.electionTitle || 'Unknown'} />
              <DetailRow label="Status" value={humanize(result.electionStatus)} />
              <DetailRow label="Submitted" value={formatDate(result.submittedAt)} />
              <DetailRow
                label="Integrity"
                value={result.integrityVerified ? 'Hash matched' : 'Mismatch detected'}
              />
            </View>
            <View style={{ marginTop: 14 }}>
              <Notice tone={result.integrityVerified ? 'success' : 'warning'}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                  <CheckCircle2
                    size={15}
                    color={result.integrityVerified ? COLORS.civicGreen : COLORS.civicAmber}
                  />
                  <Text style={[TYPE.secondary, { color: COLORS.ink, flex: 1 }]}>
                    {result.integrityVerified
                      ? 'Your sealed ballot is present in the ledger and its cryptographic digest matches.'
                      : 'Receipt found, but integrity verification reported a discrepancy. Contact your election administrator.'}
                  </Text>
                </View>
              </Notice>
            </View>
          </Card>
        ) : (
          <Notice tone="warning" title="Receipt not found">
            {result.message || 'No submitted ballot matches that receipt hash. Double-check the reference and try again.'}
          </Notice>
        )
      )}

      <Button variant="ghost" onPress={() => navigation.navigate('ElectionsList')}>
        Browse elections
      </Button>
    </Screen>
  );
}
