import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, SafeAreaView, ActivityIndicator, TextInput, Alert, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ArrowLeft, Search } from 'lucide-react-native';
import { useAuth } from '../../context/AuthContext';
import { adminApi } from '../../api/admin';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { CIVIC_TOKENS } from '../../fonts/loadFonts';

export const AbuseDetectionScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const { user } = useAuth();

  const [searchTerm, setSearchTerm] = useState('');
  const [shieldActive, setShieldActive] = useState(true);
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchReports = () => {
    if (user) {
      adminApi
        .getAbuseReports(user)
        .then((res) => {
          const fetched = (res.reports || []).map((r: any) => ({
            id: r.id,
            time: r.createdAt ? new Date(r.createdAt).toLocaleTimeString() + ' UTC' : 'N/A',
            type: r.reason || r.type || 'Anomalous Request Spike',
            geo: r.ipAddress || r.source || '127.0.0.1',
            severity: r.severity || 'MEDIUM',
            action: r.status === 'RESOLVED' ? 'RESOLVED' : 'BLOCKED',
            hash: r.id?.substring(0, 8) || '0x00...00',
          }));
          setEvents(fetched);
        })
        .catch((err) => console.error('Failed to load abuse reports', err))
        .finally(() => setLoading(false));
    }
  };

  useEffect(() => {
    fetchReports();
  }, [user]);

  const handleResolve = async (reportId: string) => {
    if (!user) return;
    try {
      await adminApi.resolveAbuseReport(user, reportId, 'Manually reviewed and resolved by Super Admin');
      Alert.alert('Threat Resolved', 'Incident marked as mitigated and logged to permanent audit ledger.');
      fetchReports();
    } catch (err: any) {
      Alert.alert('Error', err?.message || 'Failed to resolve report.');
    }
  };

  const filteredEvents = events.filter(
    (e) =>
      e.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.geo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.action.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
          // Scanning Edge Defense Telemetry...
        </Text>
      </View>
    );
  }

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
          headerPrefix="// INTRUSION & THREAT DEFENSE"
          title="ABUSE MONITORING & INTERCEPTION"
          style={{ marginBottom: 16 }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', marginVertical: 8, gap: 8 }}>
            <StatusStamp
              status={shieldActive ? 'live' : 'pending'}
              label={shieldActive ? 'EDGE PERIMETER ACTIVE' : 'PERIMETER RELAXED'}
            />
          </View>
          <Text
            style={{
              fontFamily: 'SpaceGrotesk',
              fontSize: 13,
              color: CIVIC_TOKENS.inkSecondary,
              lineHeight: 18,
              marginBottom: 12,
            }}
          >
            Automated heuristic edge defenses against Sybil attacks, blinded signature replay probes, DDoS saturation bursts, and credential stuffing vectors.
          </Text>

          <BrutalistButton
            variant={shieldActive ? 'primary' : 'outline'}
            size="sm"
            onPress={() => setShieldActive(!shieldActive)}
          >
            {shieldActive ? 'SHIELD LOCKDOWN ACTIVE' : 'ENGAGE SHIELD LOCKDOWN'}
          </BrutalistButton>
        </CivicCard>

        {/* Filter Input */}
        <View
          style={{
            backgroundColor: CIVIC_TOKENS.paper,
            borderWidth: 2,
            borderColor: CIVIC_TOKENS.ink,
            flexDirection: 'row',
            alignItems: 'center',
            paddingHorizontal: 12,
            marginBottom: 16,
          }}
        >
          <Search size={18} color={CIVIC_TOKENS.inkMuted} />
          <TextInput
            placeholder="Search vector, IP, or resolution status..."
            placeholderTextColor={CIVIC_TOKENS.inkMuted}
            value={searchTerm}
            onChangeText={setSearchTerm}
            style={{
              flex: 1,
              paddingVertical: 12,
              paddingHorizontal: 8,
              fontFamily: 'SpaceMono',
              fontSize: 12,
              color: CIVIC_TOKENS.ink,
            }}
          />
        </View>

        {/* Events / Incidents */}
        <Text
          style={{
            fontFamily: 'SpaceMono',
            fontSize: 12,
            color: CIVIC_TOKENS.inkMuted,
            textTransform: 'uppercase',
            marginBottom: 8,
          }}
        >
          // ACTIVE INCIDENT REGISTRY ({filteredEvents.length})
        </Text>

        {filteredEvents.length === 0 ? (
          <CivicCard title="NO THREAT ANOMALIES DETECTED" headerPrefix="// PERIMETER CLEAR">
            <Text
              style={{
                fontFamily: 'SpaceGrotesk',
                fontSize: 13,
                color: CIVIC_TOKENS.inkMuted,
                paddingVertical: 12,
              }}
            >
              Zero active perimeter violations or rate-limit saturation events recorded.
            </Text>
          </CivicCard>
        ) : (
          filteredEvents.map((evt) => {
            const isResolved = evt.action === 'RESOLVED';
            const isCritical = evt.severity === 'CRITICAL';
            return (
              <CivicCard
                key={evt.id}
                headerPrefix={`// SEVERITY: ${evt.severity}`}
                title={evt.type}
                style={{
                  marginBottom: 12,
                  borderLeftWidth: 4,
                  borderLeftColor: isResolved
                    ? CIVIC_TOKENS.civicGreen
                    : isCritical
                    ? CIVIC_TOKENS.civicRed
                    : CIVIC_TOKENS.civicAmber,
                }}
              >
                <View style={{ gap: 6, marginVertical: 6 }}>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                    <Text style={{ fontFamily: 'SpaceMono', fontSize: 11, color: CIVIC_TOKENS.inkMuted }}>
                      ORIGIN IP / SOURCE:
                    </Text>
                    <Text style={{ fontFamily: 'SpaceMono', fontSize: 11, color: CIVIC_TOKENS.ink, fontWeight: 'bold' }}>
                      {evt.geo}
                    </Text>
                  </View>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                    <Text style={{ fontFamily: 'SpaceMono', fontSize: 11, color: CIVIC_TOKENS.inkMuted }}>
                      TIMESTAMP:
                    </Text>
                    <Text style={{ fontFamily: 'SpaceMono', fontSize: 11, color: CIVIC_TOKENS.ink }}>
                      {evt.time}
                    </Text>
                  </View>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                    <Text style={{ fontFamily: 'SpaceMono', fontSize: 11, color: CIVIC_TOKENS.inkMuted }}>
                      INCIDENT HASH:
                    </Text>
                    <Text style={{ fontFamily: 'SpaceMono', fontSize: 11, color: CIVIC_TOKENS.inkMuted }}>
                      {evt.hash}
                    </Text>
                  </View>
                </View>

                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginTop: 8,
                    paddingTop: 8,
                    borderTopWidth: 1,
                    borderTopColor: CIVIC_TOKENS.wireHairline,
                  }}
                >
                  <StatusStamp
                    status={isResolved ? 'verified' : 'danger'}
                    label={isResolved ? 'RESOLVED' : 'BLOCKED AT EDGE'}
                  />
                  {!isResolved && (
                    <BrutalistButton
                      variant="outline"
                      size="sm"
                      onPress={() => handleResolve(evt.id)}
                    >
                      RESOLVE THREAT
                    </BrutalistButton>
                  )}
                </View>
              </CivicCard>
            );
          })
        )}
      </ScrollView>
    </SafeAreaView>
  );
};
