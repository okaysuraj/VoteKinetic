import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, SafeAreaView, ActivityIndicator, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Building2, ArrowLeft, ArrowRight } from 'lucide-react-native';
import { useAuth } from '../../context/AuthContext';
import { organizationApi } from '../../api/organizations';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { CIVIC_TOKENS } from '../../fonts/loadFonts';

export const OrganizationSelectionScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const { user } = useAuth();
  const [organizations, setOrganizations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      organizationApi.list(user)
        .then(res => {
          setOrganizations(res.organizations || []);
        })
        .catch(err => console.error('Failed to load organizations', err))
        .finally(() => setLoading(false));
    }
  }, [user]);

  if (loading) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: CIVIC_TOKENS.canvas, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color={CIVIC_TOKENS.ink} />
        <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 12, color: CIVIC_TOKENS.inkMuted, marginTop: 12 }}>
          CONNECTING TO TENANT DIRECTORY...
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
            onPress={() => navigation.navigate('ElectionAdminDashboard')}
            icon={<ArrowLeft size={16} color={CIVIC_TOKENS.ink} />}
          >
            RETURN TO ADMIN CONSOLE
          </BrutalistButton>
        </View>

        <View style={{ marginBottom: 20 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <StatusStamp status="verified" label="MULTI-TENANT ROSTER" size="sm" />
            <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: CIVIC_TOKENS.inkMuted }}>
              JURISDICTIONS: {organizations.length}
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
            ORGANIZATION SWITCHER
          </Text>
          <Text
            style={{
              fontFamily: 'PlusJakartaSans_400Regular',
              fontSize: 13,
              color: CIVIC_TOKENS.inkSecondary,
              lineHeight: 18,
            }}
          >
            Select a sovereign institutional tenant to administer ballots, electors, and cryptographic settings.
          </Text>
        </View>

        <CivicCard headerPrefix="// ACCREDITED TENANTS" title="ACTIVE ORGANIZATIONS" shadow="md">
          <View style={{ gap: 12 }}>
            {organizations.length > 0 ? (
              organizations.map((org: any) => (
                <TouchableOpacity
                  key={org.id}
                  onPress={() => navigation.navigate('OrganizationOverview', { orgId: org.id })}
                  style={{
                    padding: 16,
                    backgroundColor: CIVIC_TOKENS.canvas,
                    borderWidth: 2,
                    borderColor: CIVIC_TOKENS.ink,
                    gap: 8,
                  }}
                >
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                      <Building2 size={20} color={CIVIC_TOKENS.ink} />
                      <Text style={{ fontFamily: 'SpaceGrotesk_700Bold', fontSize: 16, color: CIVIC_TOKENS.ink }}>
                        {org.name}
                      </Text>
                    </View>
                    <ArrowRight size={18} color={CIVIC_TOKENS.ink} />
                  </View>

                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', borderTopWidth: 1, borderColor: CIVIC_TOKENS.wireSubtle, paddingTop: 8 }}>
                    <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: CIVIC_TOKENS.inkMuted }}>
                      DOMAIN: {org.domain || 'N/A'}
                    </Text>
                    <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: CIVIC_TOKENS.civicBlue }}>
                      TIMEZONE: {org.timezone || 'UTC'}
                    </Text>
                  </View>
                </TouchableOpacity>
              ))
            ) : (
              <View style={{ padding: 24, backgroundColor: CIVIC_TOKENS.canvas, borderWidth: 1, borderColor: CIVIC_TOKENS.wireSubtle, alignItems: 'center' }}>
                <Text style={{ fontFamily: 'SpaceGrotesk_700Bold', fontSize: 14, color: CIVIC_TOKENS.ink, marginBottom: 4 }}>
                  NO JURISDICTIONS FOUND
                </Text>
                <Text style={{ fontFamily: 'PlusJakartaSans_400Regular', fontSize: 12, color: CIVIC_TOKENS.inkSecondary, textAlign: 'center' }}>
                  Your account is not associated with any organization tenant yet.
                </Text>
              </View>
            )}

            <BrutalistButton
              variant="outline"
              size="md"
              fullWidth
              onPress={() => navigation.navigate('ElectionAdminDashboard')}
            >
              RETURN TO ADMIN CONSOLE
            </BrutalistButton>
          </View>
        </CivicCard>
      </ScrollView>
    </SafeAreaView>
  );
};
