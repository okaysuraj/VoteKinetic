import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, SafeAreaView, ActivityIndicator, Switch, Alert, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ArrowLeft } from 'lucide-react-native';
import { useAuth } from '../../context/AuthContext';
import { systemApi } from '../../api/admin';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { CIVIC_TOKENS } from '../../fonts/loadFonts';

interface FlagConfig {
  key: string;
  title: string;
  desc: string;
  impact: string;
}

const FLAG_CONFIGS: FlagConfig[] = [
  {
    key: 'biometric',
    title: 'Biometric Hardware Enclave (WebAuthn)',
    desc: 'Enforce FIPS 140-3 biometric passkey challenge on ballot submission across all tenants.',
    impact: 'CRITICAL SECURITY',
  },
  {
    key: 'zkp',
    title: 'Zero-Knowledge Groth16 Batch Proofs',
    desc: 'Verify cryptographic zero-knowledge polynomial proofs before sealing blocks to ledger.',
    impact: 'CONSENSUS INTEGRITY',
  },
  {
    key: 'offlineQueue',
    title: 'Decentralized Offline Vote Queue',
    desc: 'Allow voters in low-connectivity areas to cache encrypted ballots in client hardware storage.',
    impact: 'VOTER ACCESSIBILITY',
  },
  {
    key: 'quantumCipher',
    title: 'NIST Post-Quantum Kyber-1024 Cipher',
    desc: 'Migrate active session keys from standard RSA-4096 to post-quantum lattice-based encryption.',
    impact: 'FUTURE DEFENSE',
  },
  {
    key: 'latinSquareShuffle',
    title: 'Latin-Square Candidate Randomization',
    desc: 'Dynamically reorder ballot candidates per voter to eliminate alphabetical primacy bias.',
    impact: 'BALLOT FAIRNESS',
  },
  {
    key: 'strictNullifierCheck',
    title: 'Strict Nullifier Double-Spend Defense',
    desc: 'Real-time atomic check of cryptographic voter nullifiers against in-memory Bloom filter index.',
    impact: 'ZERO DOUBLE-VOTING',
  },
];

export const FeatureFlagsScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const { user } = useAuth();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [flags, setFlags] = useState<Record<string, boolean>>({
    biometric: true,
    zkp: true,
    offlineQueue: true,
    quantumCipher: false,
    latinSquareShuffle: true,
    strictNullifierCheck: true,
  });

  useEffect(() => {
    if (user) {
      systemApi
        .getFeatureFlags(user)
        .then((res) => {
          if (res.flags && Object.keys(res.flags).length > 0) {
            setFlags((prev) => ({ ...prev, ...res.flags }));
          }
        })
        .catch((err) => console.error('Failed to fetch flags', err))
        .finally(() => setLoading(false));
    }
  }, [user]);

  const toggleFlag = (key: string) => {
    setFlags((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = async () => {
    if (!user) return;
    setSaving(true);
    try {
      await Promise.all(
        Object.entries(flags).map(([key, enabled]) =>
          systemApi.updateFeatureFlag(user, { key, enabled })
        )
      );
      Alert.alert('Protocol Flags Saved', 'Global feature flags committed across all tenants.');
    } catch (err: any) {
      Alert.alert('Error', err?.message || 'Failed to update feature flags.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: CIVIC_TOKENS.canvas,
        }}
      >
        <ActivityIndicator size="large" color={CIVIC_TOKENS.ink} />
        <Text
          style={{
            fontFamily: 'SpaceMono',
            marginTop: 12,
            fontSize: 12,
            color: CIVIC_TOKENS.inkMuted,
            textTransform: 'uppercase',
          }}
        >
          // Loading Protocol Flags...
        </Text>
      </View>
    );
  }

  const activeCount = Object.values(flags).filter(Boolean).length;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: CIVIC_TOKENS.canvas }}>
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 60 }}>
        {/* Navigation & Header */}
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 16 }}
        >
          <ArrowLeft size={16} color={CIVIC_TOKENS.inkMuted} />
          <Text
            style={{
              fontFamily: 'SpaceMono',
              fontSize: 12,
              color: CIVIC_TOKENS.inkMuted,
              marginLeft: 8,
              textTransform: 'uppercase',
            }}
          >
            // Back to Super Admin
          </Text>
        </TouchableOpacity>

        <CivicCard
          headerPrefix="// SYSTEM KERNEL"
          title="PROTOCOL FEATURE FLAGS"
          style={{ marginBottom: 16 }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', marginVertical: 8 }}>
            <StatusStamp
              status="live"
              label={`${activeCount}/${FLAG_CONFIGS.length} ACTIVE ENCLAVES`}
            />
          </View>
          <Text
            style={{
              fontFamily: 'SpaceGrotesk',
              fontSize: 13,
              color: CIVIC_TOKENS.inkSecondary,
              lineHeight: 18,
            }}
          >
            Dynamically toggle runtime consensus modules, zero-knowledge verification protocols, and
            cryptographic hardware requirements across the global cluster.
          </Text>
        </CivicCard>

        {/* Flag List */}
        {FLAG_CONFIGS.map((flag) => {
          const isEnabled = flags[flag.key] ?? false;
          return (
            <CivicCard
              key={flag.key}
              headerPrefix={`// ${flag.impact}`}
              title={flag.title}
              style={{
                marginBottom: 12,
                borderLeftWidth: 4,
                borderLeftColor: isEnabled ? CIVIC_TOKENS.civicGreen : CIVIC_TOKENS.inkMuted,
              }}
            >
              <Text
                style={{
                  fontFamily: 'SpaceGrotesk',
                  fontSize: 12,
                  color: CIVIC_TOKENS.inkSecondary,
                  lineHeight: 16,
                  marginBottom: 12,
                }}
              >
                {flag.desc}
              </Text>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingTop: 8,
                  borderTopWidth: 1,
                  borderTopColor: CIVIC_TOKENS.wireHairline,
                }}
              >
                <Text
                  style={{
                    fontFamily: 'SpaceMono',
                    fontSize: 11,
                    color: isEnabled ? CIVIC_TOKENS.civicGreen : CIVIC_TOKENS.inkMuted,
                    textTransform: 'uppercase',
                    fontWeight: 'bold',
                  }}
                >
                  {isEnabled ? '● FLAG ENGAGED' : '○ DEACTIVATED'}
                </Text>
                <Switch
                  value={isEnabled}
                  onValueChange={() => toggleFlag(flag.key)}
                  trackColor={{
                    false: CIVIC_TOKENS.wireSubtle,
                    true: CIVIC_TOKENS.ink,
                  }}
                  thumbColor={isEnabled ? CIVIC_TOKENS.paper : CIVIC_TOKENS.inkMuted}
                />
              </View>
            </CivicCard>
          );
        })}

        {/* Action Button */}
        <View style={{ marginTop: 12 }}>
          <BrutalistButton
            variant="primary"
            size="lg"
            disabled={saving}
            isLoading={saving}
            onPress={handleSave}
          >
            {saving ? 'COMMITTING CHANGES...' : 'COMMIT PROTOCOL FLAGS'}
          </BrutalistButton>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
