import { goBack } from '../../navigation/helpers';
import { useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../../context/AuthContext';
import { platformSettingsApi, type PlatformSettingsData } from '../../api/admin';
import { Screen } from '../../components/ui/Screen';
import { FormSection, ToggleRow, DataState, Notice } from '../../components/ui/Details';
import { TextField } from '../../components/ui/TextField';
import { Button } from '../../components/ui/Button';
import { ConfirmAction } from '../../components/ui/ConfirmAction';
import { SegmentedControl } from '../../components/ui/SegmentedControl';
import { TYPE } from '../../theme';

export function PlatformSettingsScreen() {
  const navigation = useNavigation<any>();
  const { user } = useAuth();
  const query = useQuery({ queryKey: ['platform-settings', user?.uid], queryFn: () => platformSettingsApi.get(user!), enabled: !!user });
  const [settings, setSettings] = useState<Partial<PlatformSettingsData>>({});
  const [timeout, setTimeoutValue] = useState('');
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  useEffect(() => { if (query.data) { setSettings(query.data.settings); setTimeoutValue(String(query.data.settings.sessionTimeoutMinutes)); } }, [query.data]);
  const change = (key: keyof PlatformSettingsData, value: boolean | string) => { setSettings(previous => ({ ...previous, [key]: value })); setMessage(''); };
  const valid = /^\d+$/.test(timeout) && +timeout >= 1 && +timeout <= 120;
  const save = async () => {
    setSaving(true); setError(''); setMessage('');
    try { await platformSettingsApi.update(user!, { ...settings, sessionTimeoutMinutes: +timeout }); await query.refetch(); setMessage('Platform settings saved.'); }
    catch (err: any) { setError(err.message || 'Couldn’t save these settings.'); } finally { setSaving(false); }
  };
  const maintain = settings.maintenanceMode && !query.data?.settings.maintenanceMode;
  return <Screen title="Platform settings" subtitle="Thoughtful defaults for every workspace." onBack={() => goBack(navigation)}
    footer={query.data && (maintain ? <ConfirmAction size="lg" disabled={saving || !valid} loading={saving} title="Enable maintenance mode?" message="This changes platform availability for your users." confirmLabel="Save and enable maintenance" onConfirm={() => void save()}>Save settings</ConfirmAction>
      : <Button size="lg" disabled={!valid} loading={saving} onPress={save}>Save settings</Button>)}>
    <DataState loading={query.isLoading} error={query.error?.message} onRetry={() => void query.refetch()}>
      <FormSection title="Availability"><ToggleRow title="Maintenance mode" description="Use when the platform needs administrative maintenance." value={!!settings.maintenanceMode} onValueChange={value => change('maintenanceMode', value)} /></FormSection>
      <FormSection title="Account security">
        <View style={{ gap: 8 }}>
          <Text style={TYPE.label}>Encryption strength</Text>
          <SegmentedControl
            value={settings.encryptionStrength === 'AES_256_GCM' ? 'AES_256_GCM' : 'AES_256'}
            onChange={value => change('encryptionStrength', value)}
            options={[
              { value: 'AES_256', label: 'AES-256' },
              { value: 'AES_256_GCM', label: 'AES-256-GCM' },
            ]}
          />
          <Text style={TYPE.caption}>Cryptographic profile saved for platform ballot key storage.</Text>
        </View>
        <ToggleRow title="Biometric enforcement" description="Platform policy for biometric authentication." value={!!settings.biometricEnforcement} onValueChange={value => change('biometricEnforcement', value)} />
        <ToggleRow title="IP whitelisting" description="Apply configured IP access restrictions." value={!!settings.ipWhitelisting} onValueChange={value => change('ipWhitelisting', value)} />
        <ToggleRow title="Fraud detection" description="Enable the platform’s fraud-detection policy." value={!!settings.fraudDetection} onValueChange={value => change('fraudDetection', value)} />
        <TextField label="Session timeout (minutes)" value={timeout} onChangeText={setTimeoutValue} keyboardType="number-pad" error={timeout && !valid ? 'Choose a whole number from 1 to 120.' : undefined} />
      </FormSection>
      <FormSection title="Regional & record settings">
        <TextField label="Default time zone" value={settings.defaultTimezone || ''} onChangeText={value => change('defaultTimezone', value)} autoCapitalize="none" />
        <TextField label="Audit log retention" value={settings.auditLogRetention || ''} onChangeText={value => change('auditLogRetention', value)} />
      </FormSection>
      {!!message && <Notice tone="success">{message}</Notice>}{!!error && <Notice tone="error">{error}</Notice>}
    </DataState>
  </Screen>;
}
