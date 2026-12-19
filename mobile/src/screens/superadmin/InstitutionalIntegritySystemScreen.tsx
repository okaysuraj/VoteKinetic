import { goBack } from '../../navigation/helpers';
import { useState } from 'react';
import { View } from 'react-native';
import { FileClock, Flag, ShieldCheck, CircleAlert, Fingerprint } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../../context/AuthContext';
import { systemApi } from '../../api/admin';
import { Screen } from '../../components/ui/Screen';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { ListRow } from '../../components/ui/ListRow';
import { DetailRow, Notice, StatGrid } from '../../components/ui/Details';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { COLORS } from '../../theme';
import { formatDate } from '../../utils/format';

type IntegrityAuditResult = Awaited<ReturnType<typeof systemApi.verifyIntegrity>>;

export function InstitutionalIntegritySystemScreen() {
  const navigation = useNavigation<any>();
  const { user } = useAuth();
  const [auditing, setAuditing] = useState(false);
  const [auditResult, setAuditResult] = useState<IntegrityAuditResult | null>(null);
  const [error, setError] = useState('');

  const runIntegrityAudit = async () => {
    if (!user || auditing) return;
    setAuditing(true);
    setError('');
    try {
      const data = await systemApi.verifyIntegrity(user);
      setAuditResult(data);
    } catch (err: any) {
      setError(err?.message || 'Couldn’t run the ballot integrity audit.');
    } finally {
      setAuditing(false);
    }
  };

  return (
    <Screen title="Election integrity" subtitle="The tools you need to review your platform." onBack={() => goBack(navigation)}>
      <Card title="SHA-256 Ballot Integrity Audit">
        <Button
          variant="civic"
          size="lg"
          loading={auditing}
          disabled={auditing}
          iconLeft={<Fingerprint size={18} color={COLORS.paper} />}
          onPress={() => void runIntegrityAudit()}
        >
          Run SHA-256 Ballot Integrity Audit
        </Button>
        {!!error && (
          <View style={{ marginTop: 14 }}>
            <Notice tone="error" title="Audit failed">{error}</Notice>
          </View>
        )}
        {auditResult && (
          <View style={{ marginTop: 16, gap: 14 }}>
            <StatusBadge
              status={auditResult.mismatchedVotes === 0 ? 'verified' : 'danger'}
              label={
                auditResult.mismatchedVotes === 0
                  ? 'All digests verified'
                  : `${auditResult.mismatchedVotes} mismatch${auditResult.mismatchedVotes === 1 ? '' : 'es'}`
              }
            />
            <StatGrid
              items={[
                { label: 'Checked votes', value: auditResult.checkedVotes },
                { label: 'Verified votes', value: auditResult.verifiedVotes },
                { label: 'Mismatched', value: auditResult.mismatchedVotes },
                {
                  label: 'Integrity rate',
                  value: `${Number(auditResult.integrityRate ?? 100).toFixed(1)}%`,
                },
              ]}
            />
            <DetailRow label="Verified at" value={formatDate(auditResult.verifiedAt)} />
            {!!auditResult.message && (
              <Notice tone={auditResult.mismatchedVotes === 0 ? 'success' : 'warning'}>
                {auditResult.message}
              </Notice>
            )}
          </View>
        )}
      </Card>

      <Card title="Review & oversight">
        <ListRow
          title="Administrative activity"
          subtitle="Inspect recorded changes and account actions"
          icon={<FileClock size={19} color={COLORS.civicBlue} />}
          onPress={() => navigation.navigate('AdminActionLogs')}
        />
        <ListRow
          title="Incident reports"
          subtitle="Review reported issues and resolutions"
          icon={<CircleAlert size={19} color={COLORS.civicBlue} />}
          onPress={() => navigation.navigate('AbuseDetection')}
        />
        <ListRow
          title="Feature controls"
          subtitle="Review configured platform flags"
          icon={<Flag size={19} color={COLORS.civicBlue} />}
          onPress={() => navigation.navigate('FeatureFlags')}
        />
        <ListRow
          title="System health"
          subtitle="Check service and database status"
          icon={<ShieldCheck size={19} color={COLORS.civicBlue} />}
          onPress={() => navigation.navigate('PlatformSystemHealth')}
          last
        />
      </Card>

      <Notice title="Keep the full picture">
        Activity records, incident review, and cryptographic ballot audits each tell part of the story. Review them together with your organization’s election procedures.
      </Notice>
    </Screen>
  );
}
