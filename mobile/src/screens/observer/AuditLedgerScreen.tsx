import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, SafeAreaView, ActivityIndicator, RefreshControl } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ArrowLeft } from 'lucide-react-native';
import { useAuth } from '../../context/AuthContext';
import { adminApi } from '../../api/admin';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { CIVIC_TOKENS } from '../../fonts/loadFonts';

export const AuditLedgerScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const { user } = useAuth();
  const [logs, setLogs] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchLogs = async () => {
    if (!user) return;
    try {
      const res = await adminApi.getAuditLogs(user, { limit: 25 });
      setLogs(res.logs || []);
      setTotal(res.total || 0);
    } catch (err) {
      console.error('Failed to load audit ledger', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, [user]);

  const onRefresh = () => {
    setRefreshing(true);
    fetchLogs();
  };

  if (loading) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: CIVIC_TOKENS.canvas, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color={CIVIC_TOKENS.ink} />
        <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 12, color: CIVIC_TOKENS.inkMuted, marginTop: 12 }}>
          SYNCHRONIZING OBSERVER AUDIT LEDGER...
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: CIVIC_TOKENS.canvas }}>
      <ScrollView
        contentContainerStyle={{ padding: 20 }}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        <View style={{ marginBottom: 16 }}>
          <BrutalistButton
            variant="ghost"
            size="sm"
            onPress={() => navigation.navigate('VoterDashboard')}
            icon={<ArrowLeft size={16} color={CIVIC_TOKENS.ink} />}
          >
            RETURN TO PRECINCT
          </BrutalistButton>
        </View>

        <View style={{ marginBottom: 20 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <StatusStamp status="live" label="OBSERVER ACCREDITED" size="sm" />
            <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: CIVIC_TOKENS.inkMuted }}>
              EVENTS: {total}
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
            IMMUTABLE AUDIT LEDGER
          </Text>
          <Text
            style={{
              fontFamily: 'PlusJakartaSans_400Regular',
              fontSize: 13,
              color: CIVIC_TOKENS.inkSecondary,
              lineHeight: 18,
            }}
          >
            Append-only record of cryptographic transactions, voting token minting, and election state transitions.
          </Text>
        </View>

        <CivicCard headerPrefix="// CRYPTOGRAPHIC RECORD" title="LEDGER TRANSACTIONS" shadow="md">
          <View style={{ gap: 10 }}>
            {logs.length > 0 ? (
              logs.map((log: any, idx: number) => (
                <View
                  key={log.id || idx}
                  style={{
                    padding: 12,
                    backgroundColor: CIVIC_TOKENS.canvas,
                    borderWidth: 1.5,
                    borderColor: CIVIC_TOKENS.ink,
                    gap: 6,
                  }}
                >
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Text style={{ fontFamily: 'SpaceGrotesk_700Bold', fontSize: 13, color: CIVIC_TOKENS.ink }}>
                      {log.action || 'TRANSACTION_COMMITTED'}
                    </Text>
                    <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 9, color: CIVIC_TOKENS.civicBlue }}>
                      {log.createdAt ? new Date(log.createdAt).toLocaleTimeString() : 'N/A'}
                    </Text>
                  </View>

                  <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                    <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: CIVIC_TOKENS.inkMuted }}>
                      ENTITY: {log.entityType || 'SYSTEM'}
                    </Text>
                    <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: CIVIC_TOKENS.inkMuted }}>
                      ID: #{log.id ? log.id.substring(0, 8) : '00000000'}
                    </Text>
                  </View>
                </View>
              ))
            ) : (
              <View style={{ padding: 24, backgroundColor: CIVIC_TOKENS.canvas, borderWidth: 1, borderColor: CIVIC_TOKENS.wireSubtle, alignItems: 'center' }}>
                <Text style={{ fontFamily: 'SpaceGrotesk_700Bold', fontSize: 14, color: CIVIC_TOKENS.ink, marginBottom: 4 }}>
                  NO LEDGER ENTRIES RECORDED
                </Text>
                <Text style={{ fontFamily: 'PlusJakartaSans_400Regular', fontSize: 12, color: CIVIC_TOKENS.inkSecondary }}>
                  Transactions will populate as voting operations proceed.
                </Text>
              </View>
            )}
          </View>
        </CivicCard>
      </ScrollView>
    </SafeAreaView>
  );
};
