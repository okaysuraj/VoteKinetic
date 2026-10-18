import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, FlatList, SafeAreaView, ActivityIndicator, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Users, Search, ArrowLeft, Ban } from 'lucide-react-native';
import { useAuth } from '../../context/AuthContext';
import { adminApi } from '../../api/admin';
import { BrutalistButton } from '../../components/ui/BrutalistButton';

import { StatusStamp } from '../../components/ui/StatusStamp';
import { CIVIC_TOKENS } from '../../fonts/loadFonts';

export const VoterRegistryScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const { user } = useAuth();

  const [voters, setVoters] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [blockingId, setBlockingId] = useState<string | null>(null);

  const fetchVoters = async () => {
    if (!user) return;
    try {
      setLoading(true);
      const data = await adminApi.getUsers(user);
      const mapped = (data || []).map((u: any) => ({
        id: u.id,
        name: u.displayName || u.email.split('@')[0],
        email: u.email,
        registrationDate: u.createdAt ? new Date(u.createdAt).toISOString().split('T')[0] : '2026-01-01',
        isActive: u.isActive !== false,
        roles: u.roles?.map((r: any) => r.role?.name).join(', ') || 'VOTER',
      }));
      setVoters(mapped);
    } catch (err) {
      console.error('Failed to load voter registry', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVoters();
  }, [user]);

  const handleBlockVoter = (voter: any) => {
    if (!user) return;
    Alert.alert(
      'Block Citizen Credential',
      `Are you sure you want to suspend voting privileges for ${voter.name} (${voter.email})?`,
      [
        { text: 'CANCEL', style: 'cancel' },
        {
          text: 'SUSPEND',
          style: 'destructive',
          onPress: async () => {
            try {
              setBlockingId(voter.id);
              await adminApi.blockVoter(user, voter.id, 'Administrative suspension');
              Alert.alert('Suspended', 'Voter credentials have been suspended.');
              fetchVoters();
            } catch (err: any) {
              Alert.alert('Error', err?.message || 'Failed to suspend voter.');
            } finally {
              setBlockingId(null);
            }
          },
        },
      ]
    );
  };

  const filteredVoters = voters.filter(
    (v) =>
      v.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderVoterItem = ({ item: voter }: { item: any }) => (
    <View
      style={{
        padding: 14,
        backgroundColor: CIVIC_TOKENS.canvas,
        borderWidth: 1.5,
        borderColor: CIVIC_TOKENS.ink,
        gap: 8,
        marginBottom: 12,
        marginHorizontal: 16,
      }}
    >
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <View style={{ flex: 1 }}>
          <Text style={{ fontFamily: 'SpaceGrotesk_700Bold', fontSize: 15, color: CIVIC_TOKENS.ink, textTransform: 'uppercase' }}>
            {voter.name}
          </Text>
          <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 11, color: CIVIC_TOKENS.inkSecondary }}>
            {voter.email}
          </Text>
        </View>
        <StatusStamp
          status={voter.isActive ? 'verified' : 'closed'}
          label={voter.isActive ? 'ACTIVE' : 'SUSPENDED'}
          size="sm"
        />
      </View>

      <View
        style={{
          borderTopWidth: 1,
          borderColor: CIVIC_TOKENS.wireSubtle,
          paddingTop: 8,
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: CIVIC_TOKENS.inkMuted }}>
          ROLE: {voter.roles} // ENROLLED: {voter.registrationDate}
        </Text>

        {voter.isActive ? (
          <BrutalistButton
            variant="outline"
            size="sm"
            loading={blockingId === voter.id}
            onPress={() => handleBlockVoter(voter)}
            icon={<Ban size={12} color={CIVIC_TOKENS.civicRed} />}
          >
            SUSPEND
          </BrutalistButton>
        ) : (
          <Text style={{ fontFamily: 'SpaceMono_700Bold', fontSize: 10, color: CIVIC_TOKENS.civicRed }}>
            ACCESS BLOCKED
          </Text>
        )}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: CIVIC_TOKENS.canvas }}>
      <FlatList
        data={filteredVoters}
        keyExtractor={(item) => item.id}
        renderItem={renderVoterItem}
        initialNumToRender={8}
        maxToRenderPerBatch={10}
        windowSize={5}
        removeClippedSubviews={true}
        contentContainerStyle={{ paddingBottom: 40 }}
        ListHeaderComponent={
          <View style={{ padding: 16 }}>
            {/* Navigation Bar */}
            <View style={{ marginBottom: 16 }}>
              <BrutalistButton
                variant="ghost"
                size="sm"
                onPress={() => navigation.navigate('SuperAdminDashboard')}
                icon={<ArrowLeft size={16} color={CIVIC_TOKENS.ink} />}
              >
                RETURN TO ADMIN CONSOLE
              </BrutalistButton>
            </View>

            {/* Masthead Banner */}
            <View style={{ marginBottom: 20 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <StatusStamp status="live" label="ROSTER AUDITED" size="sm" />
                <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: CIVIC_TOKENS.inkMuted, textTransform: 'uppercase' }}>
                  // CIVIC REGISTER SYNC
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
                VOTER REGISTRY
              </Text>
              <Text
                style={{
                  fontFamily: 'PlusJakartaSans_400Regular',
                  fontSize: 13,
                  color: CIVIC_TOKENS.inkSecondary,
                  lineHeight: 18,
                }}
              >
                Cryptographically certified electors authorized to receive blinded ballots for sovereign election cycles.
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
                placeholder="Search by name, email, or serial ID..."
                placeholderTextColor={CIVIC_TOKENS.inkMuted}
                value={searchQuery}
                onChangeText={setSearchQuery}
                style={{
                  flex: 1,
                  fontFamily: 'SpaceMono_400Regular',
                  fontSize: 12,
                  color: CIVIC_TOKENS.ink,
                  paddingVertical: 12,
                }}
              />
            </View>

            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <Text style={{ fontFamily: 'SpaceGrotesk_700Bold', fontSize: 14, color: CIVIC_TOKENS.ink, textTransform: 'uppercase' }}>
                // VOTER DIRECTORY ({filteredVoters.length})
              </Text>
            </View>
          </View>
        }
        ListEmptyComponent={
          loading ? (
            <View style={{ padding: 32, alignItems: 'center', gap: 10 }}>
              <ActivityIndicator size="large" color={CIVIC_TOKENS.ink} />
              <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 11, color: CIVIC_TOKENS.inkMuted }}>
                RETRIEVING ACCREDITED VOTER ROSTER...
              </Text>
            </View>
          ) : (
            <View style={{ margin: 16, padding: 24, alignItems: 'center', backgroundColor: CIVIC_TOKENS.canvas, borderWidth: 1, borderColor: CIVIC_TOKENS.wireSubtle }}>
              <Users size={32} color={CIVIC_TOKENS.inkMuted} style={{ marginBottom: 8 }} />
              <Text style={{ fontFamily: 'SpaceGrotesk_700Bold', fontSize: 14, color: CIVIC_TOKENS.ink, marginBottom: 4 }}>
                NO ELECTORS FOUND
              </Text>
              <Text style={{ fontFamily: 'PlusJakartaSans_400Regular', fontSize: 12, color: CIVIC_TOKENS.inkSecondary, textAlign: 'center' }}>
                {searchQuery ? 'No electors match the active search query filter.' : 'No voters have been enrolled in the registry yet.'}
              </Text>
            </View>
          )
        }
      />
    </SafeAreaView>
  );
};
