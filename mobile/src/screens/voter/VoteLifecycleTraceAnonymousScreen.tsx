import { goBack } from '../../navigation/helpers';
import { useState } from 'react';
import { Text, View } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import * as Clipboard from 'expo-clipboard';
import { Check, Copy, LockKeyhole, Search } from 'lucide-react-native';
import { voteApi } from '../../api/elections';
import { Screen } from '../../components/ui/Screen';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { EmptyState } from '../../components/ui/EmptyState';
import { DetailRow, Notice } from '../../components/ui/Details';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { BORDER, COLORS, FONTS, RADIUS, TYPE } from '../../theme';
import { formatDate, humanize } from '../../utils/format';

type VerificationResult = Awaited<ReturnType<typeof voteApi.verifyReceipt>>;

export function VoteLifecycleTraceAnonymousScreen() {
  const navigation = useNavigation<any>();
  const { params } = useRoute<any>();
  const receipt = params?.receipt;
  const [copied, setCopied] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [result, setResult] = useState<VerificationResult | null>(null);
  const [error, setError] = useState('');

  const verify = async () => {
    if (!receipt || verifying) return;
    setVerifying(true);
    setError('');
    try {
      const data = await voteApi.verifyReceipt(String(receipt));
      setResult(data);
    } catch (err: any) {
      setError(err?.message || 'Couldn’t verify this receipt. Check your connection and try again.');
    } finally {
      setVerifying(false);
    }
  };

  return (
    <Screen title="About your receipt" subtitle="Keep a record of your participation." onBack={() => goBack(navigation)}>
      {!receipt ? (
        <EmptyState
          title="No receipt provided"
          message="Open this page from your voting receipt."
          action="Go back"
          onAction={() => goBack(navigation)}
        />
      ) : (
        <>
          <Card title="Your reference">
            <Text
              selectable
              style={{
                ...FONTS.mono,
                fontSize: 12,
                lineHeight: 20,
                color: COLORS.ink,
                padding: 14,
                borderRadius: RADIUS.small,
                borderWidth: BORDER.thin,
                borderColor: COLORS.wire,
                backgroundColor: COLORS.canvas,
              }}
            >
              {receipt}
            </Text>
            <View style={{ height: 14 }} />
            <View style={{ gap: 10 }}>
              <Button
                variant="civic"
                loading={verifying}
                disabled={verifying}
                iconLeft={<Search size={17} color={COLORS.paper} />}
                onPress={() => void verify()}
              >
                Verify receipt online
              </Button>
              <Button
                variant="secondary"
                iconLeft={
                  copied ? <Check size={17} color={COLORS.civicGreen} /> : <Copy size={17} color={COLORS.ink} />
                }
                onPress={async () => {
                  try {
                    await Clipboard.setStringAsync(receipt);
                    setCopied(true);
                  } catch {
                    setError('Couldn’t copy receipt. Please try again.');
                  }
                }}
              >
                {copied ? 'Receipt copied' : 'Copy receipt'}
              </Button>
            </View>
          </Card>

          {!!error && <Notice tone="error" title="Verification failed">{error}</Notice>}

          {result && (
            result.found ? (
              <Card
                title="Live verification result"
                headerRight={
                  <StatusBadge
                    status={result.integrityVerified ? 'verified' : 'danger'}
                    label={result.integrityVerified ? 'Integrity verified' : 'Check required'}
                  />
                }
              >
                <DetailRow label="Election" value={result.electionTitle || 'Unknown'} />
                <DetailRow label="Election status" value={humanize(result.electionStatus)} />
                <DetailRow label="Submitted at" value={formatDate(result.submittedAt)} />
                <DetailRow
                  label="Cryptographic check"
                  value={result.integrityVerified ? 'Passed' : 'Mismatch'}
                />
              </Card>
            ) : (
              <Notice tone="warning" title="Receipt not found">
                {result.message || 'No matching ballot record was returned for this reference.'}
              </Notice>
            )
          )}

          <Card title="What to keep">
            <Text style={TYPE.body}>
              This is the reference returned when you submitted your ballot. Save it with the name of your election.
            </Text>
            <Text style={[TYPE.secondary, { marginTop: 10 }]}>
              You can re-verify it anonymously at any time from About results & receipts.
            </Text>
          </Card>
          <View style={{ flexDirection: 'row', gap: 10, paddingHorizontal: 4 }}>
            <LockKeyhole size={18} color={COLORS.civicBlue} />
            <Text style={[TYPE.secondary, { flex: 1 }]}>
              The reference does not contain your candidate selection.
            </Text>
          </View>
        </>
      )}
    </Screen>
  );
}
