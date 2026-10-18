import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, SafeAreaView, ActivityIndicator, Switch, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ArrowLeft, Save } from 'lucide-react-native';
import { useAuth } from '../../context/AuthContext';
import { platformSettingsApi } from '../../api/admin';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { CIVIC_TOKENS } from '../../fonts/loadFonts';

export const PlatformSettingsScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const { user } = useAuth();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [settings, setSettings] = useState<any>({
    maintenanceMode: false,
    biometricEnforcement: true,
    ipWhitelisting: false,
    fraudDetection: true,
  });

  useEffect(() => {
    if (user) {
      platformSettingsApi.get(user)
        .then(res => {
          if (res.settings) {
            setSettings(res.settings);
          }
        })
        .catch(err => console.error('Failed to load platform settings', err))
        .finally(() => setLoading(false));
    }
  }, [user]);

  const handleSave = async () => {
    if (!user) return;
    setSaving(true);
    try {
      await platformSettingsApi.update(user, settings);
      Alert.alert('Settings Committed', 'Global platform configuration successfully updated.');
    } catch (err: any) {
      Alert.alert('Error', err?.message || 'Failed to update platform settings.');
    } finally {
      setSaving(false);
    }
  };

  const toggleSetting = (key: string) => {
    setSettings((prev: any) => ({ ...prev, [key]: !prev[key] }));
  };

  if (loading) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: CIVIC_TOKENS.canvas, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color={CIVIC_TOKENS.ink} />
        <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 12, color: CIVIC_TOKENS.inkMuted, marginTop: 12 }}>
          ACCESSING GLOBAL ROOT CONFIGURATION...
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: CIVIC_TOKENS.canvas }}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <View style={{ marginBottom: 16 }}>
          <BrutalistButton
            variant="ghost"
            size="sm"
            onPress={() => navigation.navigate('SuperAdminDashboard')}
            icon={<ArrowLeft size={16} color={CIVIC_TOKENS.ink} />}
          >
            RETURN TO ROOT CONSOLE
          </BrutalistButton>
        </View>

        <View style={{ marginBottom: 20 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <StatusStamp status="live" label="ROOT ARCHITECTURE" size="sm" />
            <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: CIVIC_TOKENS.inkMuted }}>
              SUPER ADMIN CONSOLE
            </Text>
          </View>
          <Text
            style={{
              fontFamily: 'SpaceGrotesk_700Bold',
              fontSize: 24,
              color: CIVIC_TOKENS.ink,
              textTransform: 'uppercase',
              marginBottom: 8,
            }}
          >
            PLATFORM SETTINGS
          </Text>
          <Text
            style={{
              fontFamily: 'PlusJakartaSans_400Regular',
              fontSize: 13,
              color: CIVIC_TOKENS.inkSecondary,
              lineHeight: 18,
            }}
          >
            Configure platform-wide enforcement parameters, security policies, and maintenance outage modes.
          </Text>
        </View>

        <CivicCard headerPrefix="// SECURITY POLICIES" title="GLOBAL ENFORCEMENT" shadow="md">
          <View style={{ gap: 16 }}>
            {[
              { key: 'maintenanceMode', title: 'System Maintenance Outage Mode', desc: 'Suspends all voting operations globally for upgrades.' },
              { key: 'biometricEnforcement', title: 'FIPS 140-3 Biometric Enforcement', desc: 'Requires hardware enclave biometric challenge before ballot submission.' },
              { key: 'fraudDetection', title: 'Real-time Edge Anomaly Detection', desc: 'Analyzes submission velocities and drops repeated probe attacks.' },
              { key: 'ipWhitelisting', title: 'Strict IP Perimeter Enforcement', desc: 'Restricts administrative console access to verified institutional IP blocks.' },
            ].map(item => (
              <View
                key={item.key}
                style={{
                  padding: 14,
                  backgroundColor: CIVIC_TOKENS.canvas,
                  borderWidth: 1.5,
                  borderColor: CIVIC_TOKENS.ink,
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 12,
                }}
              >
                <View style={{ flex: 1 }}>
                  <Text style={{ fontFamily: 'SpaceGrotesk_700Bold', fontSize: 13, color: CIVIC_TOKENS.ink }}>
                    {item.title}
                  </Text>
                  <Text style={{ fontFamily: 'PlusJakartaSans_400Regular', fontSize: 11, color: CIVIC_TOKENS.inkSecondary, marginTop: 2 }}>
                    {item.desc}
                  </Text>
                </View>
                <Switch
                  value={!!settings[item.key]}
                  onValueChange={() => toggleSetting(item.key)}
                  trackColor={{ false: '#d4d4d8', true: CIVIC_TOKENS.ink }}
                  thumbColor={settings[item.key] ? CIVIC_TOKENS.paper : '#f4f4f5'}
                />
              </View>
            ))}

            <BrutalistButton
              variant="primary"
              size="lg"
              fullWidth
              onPress={handleSave}
              disabled={saving}
              icon={<Save size={16} color={CIVIC_TOKENS.paper} />}
            >
              {saving ? 'COMMITTING POLICIES...' : 'COMMIT ROOT POLICIES'}
            </BrutalistButton>
          </View>
        </CivicCard>
      </ScrollView>
    </SafeAreaView>
  );
};
