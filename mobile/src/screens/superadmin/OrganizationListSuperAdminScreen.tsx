import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, ScrollView, SafeAreaView, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Building2, Search, ArrowLeft, ChevronRight } from 'lucide-react-native';
import { useAuth } from '../../context/AuthContext';
import { organizationApi } from '../../api/organizations';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { CIVIC_TOKENS } from '../../fonts/loadFonts';

export const OrganizationListSuperAdminScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const { user } = useAuth();

  const [organizations, setOrganizations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchOrganizations = async () => {
    if (!user) return;
    try {
      setLoading(true);
      const res = await organizationApi.list(user);
      setOrganizations(res.organizations || []);
    } catch (err) {
      console.error('Failed to load organizations', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrganizations();
  }, [user]);

  const filteredOrgs = organizations.filter(
    (org) =>
      org.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      org.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: CIVIC_TOKENS.canvas }}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        {/* Navigation Bar */}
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

        {/* Masthead Banner */}
        <View style={{ marginBottom: 20 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <StatusStamp status="live" label="ROOT JURISDICTIONS" size="sm" />
            <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: CIVIC_TOKENS.inkMuted, textTransform: 'uppercase' }}>
              // MULTI-TENANT ISOLATION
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
            TENANT WORKSPACES
          </Text>
          <Text
            style={{
              fontFamily: 'PlusJakartaSans_400Regular',
              fontSize: 13,
              color: CIVIC_TOKENS.inkSecondary,
              lineHeight: 18,
            }}
          >
            Directory of institutional voting entities operating under isolated cryptographic shards with dedicated consensus nodes.
          </Text>
        </View>

        {/* Search Bar */}
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: CIVIC_TOKENS.paper,
            borderWidth: 2,
            borderColor: CIVIC_TOKENS.ink,
            paddingHorizontal: 12,
            marginBottom: 20,
            gap: 8,
          }}
        >
          <Search size={18} color={CIVIC_TOKENS.inkSecondary} />
          <TextInput
            placeholder="Search by legal name or ID..."
            placeholderTextColor={CIVIC_TOKENS.inkMuted}
            value={searchTerm}
            onChangeText={setSearchTerm}
            style={{
              flex: 1,
              fontFamily: 'SpaceMono_400Regular',
              fontSize: 12,
              color: CIVIC_TOKENS.ink,
              paddingVertical: 12,
            }}
          />
        </View>

        {/* Directory Card */}
        <CivicCard
          headerPrefix="// SHARD DIRECTORY"
          title={`TENANT ENTITIES (${filteredOrgs.length})`}
          shadow="lg"
        >
          {loading ? (
            <View style={{ padding: 32, alignItems: 'center', gap: 10 }}>
              <ActivityIndicator size="large" color={CIVIC_TOKENS.ink} />
              <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 11, color: CIVIC_TOKENS.inkMuted }}>
                QUERYING SHARD REGISTRY...
              </Text>
            </View>
          ) : filteredOrgs.length === 0 ? (
            <View style={{ padding: 24, alignItems: 'center', backgroundColor: CIVIC_TOKENS.canvas, borderWidth: 1, borderColor: CIVIC_TOKENS.wireSubtle }}>
              <Building2 size={32} color={CIVIC_TOKENS.inkMuted} style={{ marginBottom: 8 }} />
              <Text style={{ fontFamily: 'SpaceGrotesk_700Bold', fontSize: 14, color: CIVIC_TOKENS.ink, marginBottom: 4 }}>
                NO TENANTS FOUND
              </Text>
              <Text style={{ fontFamily: 'PlusJakartaSans_400Regular', fontSize: 12, color: CIVIC_TOKENS.inkSecondary, textAlign: 'center' }}>
                {searchTerm ? 'No tenant workspaces match your query filter.' : 'No organizations have been provisioned in the root registry yet.'}
              </Text>
            </View>
          ) : (
            <View style={{ gap: 12 }}>
              {filteredOrgs.map((org) => (
                <View
                  key={org.id}
                  style={{
                    padding: 16,
                    backgroundColor: CIVIC_TOKENS.canvas,
                    borderWidth: 1.5,
                    borderColor: CIVIC_TOKENS.ink,
                    gap: 8,
                  }}
                >
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <View style={{ flex: 1 }}>
                      <Text style={{ fontFamily: 'SpaceGrotesk_700Bold', fontSize: 16, color: CIVIC_TOKENS.ink, textTransform: 'uppercase' }}>
                        {org.name}
                      </Text>
                      <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: CIVIC_TOKENS.inkMuted }}>
                        ID: #{org.id.substring(0, 8)} // {org.type || 'Sovereign Jurisdiction'}
                      </Text>
                    </View>
                    <StatusStamp status="live" label="ACTIVE" size="sm" />
                  </View>

                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      borderTopWidth: 1,
                      borderColor: CIVIC_TOKENS.wireSubtle,
                      paddingTop: 8,
                      marginTop: 4,
                    }}
                  >
                    <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 11, color: CIVIC_TOKENS.inkSecondary }}>
                      VOTERS: <Text style={{ fontFamily: 'SpaceMono_700Bold', color: CIVIC_TOKENS.ink }}>{org._count?.users || 0}</Text>
                    </Text>
                    <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 11, color: CIVIC_TOKENS.inkSecondary }}>
                      ELECTIONS: <Text style={{ fontFamily: 'SpaceMono_700Bold', color: CIVIC_TOKENS.civicBlue }}>{org._count?.elections || 0} LIVE</Text>
                    </Text>
                  </View>

                  <View style={{ paddingTop: 6 }}>
                    <BrutalistButton
                      variant="primary"
                      size="sm"
                      fullWidth
                      onPress={() => navigation.navigate('OrganizationDetailsSuperAdmin', { orgId: org.id })}
                      icon={<ChevronRight size={14} color={CIVIC_TOKENS.paper} />}
                    >
                      INSPECT WORKSPACE
                    </BrutalistButton>
                  </View>
                </View>
              ))}
            </View>
          )}
        </CivicCard>
      </ScrollView>
    </SafeAreaView>
  );
};
