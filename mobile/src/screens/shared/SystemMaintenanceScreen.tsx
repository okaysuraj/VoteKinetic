import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, SafeAreaView, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { RefreshCw, Wrench, ArrowLeft } from 'lucide-react-native';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { CIVIC_TOKENS } from '../../fonts/loadFonts';
import { useAuth } from '../../context/AuthContext';
import { systemApi } from '../../api/admin';
import { API_URL } from '../../config/api';

export const SystemMaintenanceScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const { user } = useAuth();
  const [checking, setChecking] = useState(false);
  const [healthStatus, setHealthStatus] = useState<{
    dbConnection?: string;
    uptime?: number;
    checkedAt?: string;
    isHealthy?: boolean;
  }>({});

  const checkStatus = async () => {
    setChecking(true);
    try {
      if (user) {
        const res = await systemApi.getHealth(user);
        setHealthStatus({
          dbConnection: res.dbConnection,
          uptime: res.uptime,
          checkedAt: new Date().toLocaleTimeString(),
          isHealthy: res.dbConnection === 'connected',
        });
      } else {
        // Unauthenticated check
        const healthUrl = API_URL.replace(/\/api\/?$/, '') + '/health';
        const response = await fetch(healthUrl).catch(() => null);
        if (response && response.ok) {
          setHealthStatus({
            dbConnection: 'connected',
            checkedAt: new Date().toLocaleTimeString(),
            isHealthy: true,
          });
        } else {
          setHealthStatus({
            dbConnection: 'maintenance',
            checkedAt: new Date().toLocaleTimeString(),
            isHealthy: false,
          });
        }
      }
    } catch {
      setHealthStatus({
        dbConnection: 'unreachable',
        checkedAt: new Date().toLocaleTimeString(),
        isHealthy: false,
      });
    } finally {
      setChecking(false);
    }
  };

  useEffect(() => {
    checkStatus();
  }, []);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: CIVIC_TOKENS.canvas }}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        {/* Header Title Banner */}
        <View style={{ marginBottom: 20 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <StatusStamp
              status={healthStatus.isHealthy ? 'verified' : 'pending'}
              label={healthStatus.isHealthy ? 'VALIDATOR ONLINE' : 'CONSENSUS UPGRADE'}
              size="sm"
            />
            <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: CIVIC_TOKENS.inkMuted, textTransform: 'uppercase' }}>
              SCHEDULED ROLLOVER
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
            MAINTENANCE WINDOW
          </Text>
          <Text
            style={{
              fontFamily: 'PlusJakartaSans_400Regular',
              fontSize: 13,
              color: CIVIC_TOKENS.inkSecondary,
              lineHeight: 18,
            }}
          >
            Consensus validator nodes are executing scheduled zero-knowledge cryptographic key rollover and Merkle tree compaction.
          </Text>
        </View>

        {/* Civic Card */}
        <CivicCard
          headerPrefix="// NODE SYNCHRONIZATION"
          title="INFRASTRUCTURE STATUS"
          shadow="lg"
        >
          <View style={{ gap: 20 }}>
            <View
              style={{
                borderBottomWidth: 2,
                borderColor: CIVIC_TOKENS.ink,
                paddingBottom: 16,
                flexDirection: 'row',
                alignItems: 'flex-start',
                gap: 14,
              }}
            >
              <View
                style={{
                  width: 48,
                  height: 48,
                  borderWidth: 2,
                  borderColor: CIVIC_TOKENS.ink,
                  backgroundColor: '#FEF3C7',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Wrench size={24} color="#92400E" />
              </View>
              <View style={{ flex: 1, gap: 4 }}>
                <Text
                  style={{
                    fontFamily: 'SpaceGrotesk_700Bold',
                    fontSize: 16,
                    color: CIVIC_TOKENS.ink,
                    textTransform: 'uppercase',
                  }}
                >
                  {healthStatus.isHealthy ? 'System Operational' : 'Ledger Compaction Active'}
                </Text>
                <Text
                  style={{
                    fontFamily: 'SpaceMono_400Regular',
                    fontSize: 11,
                    color: CIVIC_TOKENS.inkMuted,
                  }}
                >
                  NODES: 12/16 SYNCHRONIZING // RESUMPTION: ESTIMATED 15 MIN
                </Text>
              </View>
            </View>

            {/* Telemetry Status Box */}
            <View
              style={{
                padding: 16,
                backgroundColor: CIVIC_TOKENS.canvas,
                borderWidth: 2,
                borderColor: CIVIC_TOKENS.ink,
                gap: 10,
              }}
            >
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  borderBottomWidth: 1,
                  borderColor: CIVIC_TOKENS.wireSubtle,
                  paddingBottom: 6,
                }}
              >
                <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 11, color: CIVIC_TOKENS.inkMuted }}>
                  KEY EXCHANGE:
                </Text>
                <Text style={{ fontFamily: 'SpaceMono_700Bold', fontSize: 11, color: CIVIC_TOKENS.ink }}>
                  BLS12-381 ITERATION 4
                </Text>
              </View>

              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  borderBottomWidth: 1,
                  borderColor: CIVIC_TOKENS.wireSubtle,
                  paddingBottom: 6,
                }}
              >
                <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 11, color: CIVIC_TOKENS.inkMuted }}>
                  DATABASE CONSENSUS:
                </Text>
                <Text
                  style={{
                    fontFamily: 'SpaceMono_700Bold',
                    fontSize: 11,
                    color: healthStatus.isHealthy ? CIVIC_TOKENS.civicGreen : '#B45309',
                  }}
                >
                  {healthStatus.dbConnection ? healthStatus.dbConnection.toUpperCase() : 'CHECKING...'}
                </Text>
              </View>

              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                }}
              >
                <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 11, color: CIVIC_TOKENS.inkMuted }}>
                  LAST AUDIT CHECK:
                </Text>
                <Text style={{ fontFamily: 'SpaceMono_700Bold', fontSize: 11, color: CIVIC_TOKENS.civicGreen }}>
                  {healthStatus.checkedAt || 'IN PROGRESS'}
                </Text>
              </View>
            </View>

            <View style={{ gap: 12, paddingTop: 8 }}>
              <BrutalistButton
                variant="primary"
                size="md"
                fullWidth
                onPress={checkStatus}
                loading={checking}
                icon={checking ? <ActivityIndicator size="small" color={CIVIC_TOKENS.paper} /> : <RefreshCw size={16} color={CIVIC_TOKENS.paper} />}
              >
                RECHECK VALIDATOR STATUS
              </BrutalistButton>
              <BrutalistButton
                variant="outline"
                size="md"
                fullWidth
                onPress={() => navigation.navigate('Welcome')}
                icon={<ArrowLeft size={16} color={CIVIC_TOKENS.ink} />}
              >
                RETURN TO PUBLIC PORTAL
              </BrutalistButton>
            </View>
          </View>
        </CivicCard>
      </ScrollView>
    </SafeAreaView>
  );
};
