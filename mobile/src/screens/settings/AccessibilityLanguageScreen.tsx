import { goBack } from '../../navigation/helpers';
import { useEffect, useState } from 'react';
import { Linking, Platform, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Eye, Languages, Move, Type } from 'lucide-react-native';
import { useAuth } from '../../context/AuthContext';
import { userApi } from '../../api/account';
import { useInterfacePreferences } from '../../context/InterfacePreferences';
import { Screen } from '../../components/ui/Screen';
import { Card } from '../../components/ui/Card';
import { ListRow } from '../../components/ui/ListRow';
import { Button } from '../../components/ui/Button';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { FormSection, Notice, ToggleRow } from '../../components/ui/Details';
import { SegmentedControl } from '../../components/ui/SegmentedControl';
import { COLORS, TYPE } from '../../theme';

interface SavedPreferences {
  language: string;
  reducedMotion: boolean;
  highContrast: boolean;
  largeText: boolean;
}

const DEFAULT_PREFS: SavedPreferences = {
  language: 'en',
  reducedMotion: false,
  highContrast: false,
  largeText: false,
};

const LANGUAGE_OPTIONS = [
  { value: 'en', label: 'English' },
  { value: 'es', label: 'Español' },
  { value: 'fr', label: 'Français' },
];

export function AccessibilityLanguageScreen() {
  const navigation = useNavigation<any>();
  const { user } = useAuth();
  const client = useQueryClient();
  const osPreferences = useInterfacePreferences();

  const profileQuery = useQuery({
    queryKey: ['profile', user?.uid],
    queryFn: () => userApi.getProfile(user!),
    enabled: !!user,
  });

  const [prefs, setPrefs] = useState<SavedPreferences>(DEFAULT_PREFS);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const raw = (profileQuery.data?.user?.preferences || profileQuery.data?.preferences) as
      | Partial<SavedPreferences>
      | undefined;
    if (raw) {
      setPrefs({
        language: typeof raw.language === 'string' && raw.language ? raw.language : 'en',
        reducedMotion: Boolean(raw.reducedMotion),
        highContrast: Boolean(raw.highContrast),
        largeText: Boolean(raw.largeText),
      });
    }
  }, [profileQuery.data]);

  const updateField = <K extends keyof SavedPreferences>(key: K, value: SavedPreferences[K]) => {
    setPrefs(prev => ({ ...prev, [key]: value }));
    setMessage('');
    setError('');
  };

  const savePreferences = async () => {
    if (!user || saving) return;
    setSaving(true);
    setMessage('');
    setError('');
    try {
      const existing = (profileQuery.data?.user?.preferences || profileQuery.data?.preferences || {}) as Record<string, any>;
      await userApi.updateProfile(user, { preferences: { ...existing, ...prefs } });
      await client.invalidateQueries({ queryKey: ['profile'] });
      setMessage('Accessibility and language preferences saved to your account.');
    } catch (err: any) {
      setError(err?.message || 'Couldn’t save your preferences. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Screen
      title="Make yourself at home."
      subtitle="Save your account preferences and view live device settings."
      onBack={() => goBack(navigation)}
      footer={
        user ? (
          <Button size="lg" loading={saving} disabled={profileQuery.isLoading} onPress={() => void savePreferences()}>
            Save preferences
          </Button>
        ) : undefined
      }
    >
      {user && (
        <FormSection title="Saved account preferences">
          {profileQuery.isLoading ? (
            <Text style={TYPE.secondary}>Loading saved preferences…</Text>
          ) : profileQuery.error ? (
            <Notice tone="error">{profileQuery.error.message || 'Couldn’t load saved preferences.'}</Notice>
          ) : (
            <>
              <View style={{ gap: 8 }}>
                <Text style={TYPE.label}>Preferred language</Text>
                <SegmentedControl
                  value={LANGUAGE_OPTIONS.some(opt => opt.value === prefs.language) ? prefs.language : 'en'}
                  onChange={value => updateField('language', value)}
                  options={LANGUAGE_OPTIONS}
                />
                <Text style={TYPE.caption}>Stored with your account. Election content displays as provided by your organization.</Text>
              </View>
              <ToggleRow
                title="Reduced motion"
                description="Prefer gentler feedback with less animation across sessions."
                value={prefs.reducedMotion}
                onValueChange={value => updateField('reducedMotion', value)}
              />
              <ToggleRow
                title="High contrast"
                description="Request stronger borders and separation."
                value={prefs.highContrast}
                onValueChange={value => updateField('highContrast', value)}
              />
              <ToggleRow
                title="Large text"
                description="Request larger reading sizes for ballots and receipts."
                value={prefs.largeText}
                onValueChange={value => updateField('largeText', value)}
              />
            </>
          )}
        </FormSection>
      )}

      {!!message && <Notice tone="success">{message}</Notice>}
      {!!error && <Notice tone="error">{error}</Notice>}

      <Card title="Live device settings">
        <ListRow
          title="Reduce motion"
          subtitle="Gentler feedback with less movement"
          icon={<Move size={20} color={COLORS.civicBlue} />}
          trailing={<StatusBadge status={osPreferences.reduceMotion ? 'verified' : 'neutral'} label={osPreferences.reduceMotion ? 'On' : 'Off'} showDot={false} />}
        />
        <ListRow
          title="Reduce transparency"
          subtitle="Solid navigation surfaces for clarity"
          icon={<Eye size={20} color={COLORS.civicBlue} />}
          trailing={<StatusBadge status={osPreferences.reduceTransparency ? 'verified' : 'neutral'} label={osPreferences.reduceTransparency ? 'On' : 'Off'} showDot={false} />}
        />
        <ListRow
          title="Increase contrast"
          subtitle="Stronger separation around navigation"
          icon={<Eye size={20} color={COLORS.civicBlue} />}
          trailing={<StatusBadge status={osPreferences.highContrast ? 'verified' : 'neutral'} label={osPreferences.highContrast ? 'On' : 'Off'} showDot={false} />}
        />
        <ListRow
          title="Text size"
          subtitle="Follows the scale configured on your device"
          icon={<Type size={20} color={COLORS.civicBlue} />}
        />
        <ListRow
          title="App interface language"
          subtitle="System labels currently display in English"
          icon={<Languages size={20} color={COLORS.civicBlue} />}
          last
        />
      </Card>

      {Platform.OS !== 'web' ? (
        <Button variant="secondary" onPress={() => { void Linking.openSettings(); }}>
          Open device settings
        </Button>
      ) : (
        <View style={{ paddingHorizontal: 4 }}>
          <Text style={TYPE.secondary}>
            Change OS-level motion, contrast, text size, and screen reader preferences in your browser or device settings.
          </Text>
        </View>
      )}
    </Screen>
  );
}
