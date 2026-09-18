import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, ActivityIndicator, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import {
  ArrowLeft,
  Vote,
  ChevronRight,
  Users,
  Archive,
  AlertTriangle,
  RefreshCw,
  Calendar,
  Clock,
  CheckCircle2,
} from 'lucide-react-native';
import { useActiveElections } from '../../hooks/useElections';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CIVIC_TOKENS } from '../../fonts/loadFonts';

type FilterTab = 'active' | 'upcoming' | 'past';

const FILTER_TABS: { key: FilterTab; label: string }[] = [
  { key: 'active', label: 'ACTIVE' },
  { key: 'upcoming', label: 'UPCOMING' },
  { key: 'past', label: 'PAST' },
];

export const ElectionsListScreen = () => {
  const navigation = useNavigation<any>();
  const { elections, loading, error, refresh } = useActiveElections();
  const [filter, setFilter] = useState<FilterTab>('active');

  const filteredElections = elections.filter((e: any) => {
    const now = new Date();
    const startDate = new Date(e.startDate);
    const endDate = new Date(e.endDate);

    if (filter === 'active') return now >= startDate && now <= endDate;
    if (filter === 'upcoming') return now < startDate;
    if (filter === 'past') return now > endDate;
    return true;
  });

  const getDateLabel = (election: any) => {
    if (filter === 'active') return `CLOSES ${new Date(election.endDate).toLocaleDateString().toUpperCase()}`;
    if (filter === 'upcoming') return `OPENS ${new Date(election.startDate).toLocaleDateString().toUpperCase()}`;
    return `CLOSED ${new Date(election.endDate).toLocaleDateString().toUpperCase()}`;
  };

  const getStatusType = () => {
    if (filter === 'active') return 'active' as const;
    if (filter === 'upcoming') return 'pending' as const;
    return 'closed' as const;
  };

  return (
    <View style={styles.root}>
      {/* Top Bar */}
      <MobileTopBar
        title="BALLOT REGISTRY"
        actions={[
          {
            iconNode: <ArrowLeft size={16} color={CIVIC_TOKENS.ink} />,
            onPress: () => navigation.goBack(),
          },
        ]}
      />

      {/* Filter Tabs */}
      <View style={styles.filterBar}>
        <Text style={styles.filterPrefix}>// FILTER:</Text>
        <View style={styles.filterTabs}>
          {FILTER_TABS.map((tab) => {
            const active = filter === tab.key;
            return (
              <TouchableOpacity
                key={tab.key}
                onPress={() => setFilter(tab.key)}
                style={[styles.filterTab, active && styles.filterTabActive]}
                activeOpacity={0.7}
              >
                <Text style={[styles.filterTabText, active && styles.filterTabTextActive]}>
                  {tab.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* Content */}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {loading ? (
          <View style={styles.stateContainer}>
            <View style={styles.stateIconBox}>
              <ActivityIndicator size="small" color={CIVIC_TOKENS.ink} />
            </View>
            <Text style={styles.stateText}>QUERYING BALLOT REGISTRY...</Text>
            <Text style={styles.stateSubtext}>Fetching encrypted election manifests</Text>
          </View>
        ) : error ? (
          <CivicCard
            headerPrefix="// ERROR"
            title="REGISTRY UNAVAILABLE"
            shadow="sm"
            style={styles.card}
          >
            <View style={styles.errorContent}>
              <View style={styles.errorRow}>
                <View style={styles.errorIconBox}>
                  <AlertTriangle size={18} color={CIVIC_TOKENS.civicRed} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.errorTitle}>Failed to load elections</Text>
                  <Text style={styles.errorMeta}>{error}</Text>
                </View>
              </View>
              <BrutalistButton
                variant="secondary"
                size="sm"
                onPress={() => refresh()}
                iconRight={<RefreshCw size={14} color={CIVIC_TOKENS.ink} />}
              >
                RETRY CONNECTION
              </BrutalistButton>
            </View>
          </CivicCard>
        ) : filteredElections.length === 0 ? (
          <View style={styles.stateContainer}>
            <View style={styles.emptyIconBox}>
              <Archive size={24} color={CIVIC_TOKENS.inkMuted} />
            </View>
            <Text style={styles.emptyTitle}>NO {filter.toUpperCase()} ELECTIONS</Text>
            <Text style={styles.stateSubtext}>
              There are currently no {filter} elections requiring your participation.
            </Text>
          </View>
        ) : (
          <View style={styles.electionsList}>
            {/* Results Count */}
            <View style={styles.resultsRow}>
              <Text style={styles.resultsText}>
                {filteredElections.length} RECORD{filteredElections.length !== 1 ? 'S' : ''} FOUND
              </Text>
              <StatusStamp status={getStatusType()} size="sm" />
            </View>

            {filteredElections.map((election: any) => (
              <TouchableOpacity
                key={election.id}
                style={styles.electionCard}
                onPress={() => navigation.navigate('ElectionDetails', { electionId: election.id })}
                activeOpacity={0.7}
              >
                {/* Card Header */}
                <View style={styles.electionHeader}>
                  <StatusStamp
                    status={getStatusType()}
                    label={filter.toUpperCase()}
                    size="sm"
                  />
                  <Text style={styles.electionDate}>{getDateLabel(election)}</Text>
                </View>

                {/* Card Body */}
                <View style={styles.electionBody}>
                  <View style={styles.electionIconCol}>
                    <View style={styles.electionIcon}>
                      <Vote size={18} color={CIVIC_TOKENS.ink} />
                    </View>
                  </View>
                  <View style={styles.electionTextCol}>
                    <Text style={styles.electionTitle} numberOfLines={2}>
                      {election.title}
                    </Text>
                    <Text style={styles.electionDesc} numberOfLines={2}>
                      {election.description || 'Standard institutional election.'}
                    </Text>
                  </View>
                </View>

                {/* Card Footer */}
                <View style={styles.electionFooter}>
                  <View style={styles.electionMeta}>
                    <Users size={12} color={CIVIC_TOKENS.inkMuted} />
                    <Text style={styles.electionMetaText}>
                      {election.candidates?.length || 0} CANDIDATES
                    </Text>
                  </View>
                  <View style={styles.electionMeta}>
                    <Calendar size={12} color={CIVIC_TOKENS.inkMuted} />
                    <Text style={styles.electionMetaText}>
                      {election.type || 'SINGLE_CHOICE'}
                    </Text>
                  </View>
                  <ChevronRight size={16} color={CIVIC_TOKENS.ink} />
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Spacer for bottom nav */}
        <View style={{ height: 80 }} />
      </ScrollView>

      {/* Bottom Nav */}
      <MobileBottomNav
        role="voter"
        currentScreen="ElectionsList"
        onNavigate={(screen) => navigation.navigate(screen)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: CIVIC_TOKENS.canvas,
  },

  // Filter Bar
  filterBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: CIVIC_TOKENS.paper,
    borderBottomWidth: 1,
    borderBottomColor: CIVIC_TOKENS.wireHairline,
  },
  filterPrefix: {
    fontFamily: 'SpaceMono',
    fontSize: 9,
    color: CIVIC_TOKENS.inkMuted,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  filterTabs: {
    flexDirection: 'row',
    gap: 4,
    flex: 1,
  },
  filterTab: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1.5,
    borderColor: CIVIC_TOKENS.wireSubtle,
    backgroundColor: CIVIC_TOKENS.canvas,
  },
  filterTabActive: {
    backgroundColor: CIVIC_TOKENS.ink,
    borderColor: CIVIC_TOKENS.ink,
  },
  filterTabText: {
    fontFamily: 'SpaceMono-Bold',
    fontSize: 10,
    color: CIVIC_TOKENS.ink,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  filterTabTextActive: {
    color: CIVIC_TOKENS.paper,
  },

  // Scroll
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },

  // States
  stateContainer: {
    alignItems: 'center',
    paddingVertical: 60,
    gap: 10,
  },
  stateIconBox: {
    width: 56,
    height: 56,
    borderWidth: 2,
    borderColor: CIVIC_TOKENS.ink,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  stateText: {
    fontFamily: 'SpaceGrotesk-Bold',
    fontSize: 14,
    color: CIVIC_TOKENS.ink,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  stateSubtext: {
    fontFamily: 'PlusJakartaSans',
    fontSize: 12,
    color: CIVIC_TOKENS.inkMuted,
    textAlign: 'center',
    paddingHorizontal: 32,
    lineHeight: 18,
  },
  emptyIconBox: {
    width: 56,
    height: 56,
    borderWidth: 1.5,
    borderColor: CIVIC_TOKENS.wireSubtle,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  emptyTitle: {
    fontFamily: 'SpaceGrotesk-Bold',
    fontSize: 15,
    color: CIVIC_TOKENS.ink,
    letterSpacing: 1,
  },

  // Card spacing
  card: {
    marginBottom: 16,
  },

  // Error
  errorContent: {
    gap: 16,
  },
  errorRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  errorIconBox: {
    width: 36,
    height: 36,
    borderWidth: 1.5,
    borderColor: CIVIC_TOKENS.civicRed,
    alignItems: 'center',
    justifyContent: 'center',
  },
  errorTitle: {
    fontFamily: 'PlusJakartaSans-SemiBold',
    fontSize: 14,
    color: CIVIC_TOKENS.ink,
    marginBottom: 4,
  },
  errorMeta: {
    fontFamily: 'SpaceMono',
    fontSize: 10,
    color: CIVIC_TOKENS.civicRed,
  },

  // Elections List
  electionsList: {
    gap: 12,
  },
  resultsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  resultsText: {
    fontFamily: 'SpaceMono',
    fontSize: 9,
    color: CIVIC_TOKENS.inkMuted,
    letterSpacing: 2,
    textTransform: 'uppercase',
  },

  // Election Card
  electionCard: {
    backgroundColor: CIVIC_TOKENS.paper,
    borderWidth: 2,
    borderColor: CIVIC_TOKENS.ink,
    shadowColor: CIVIC_TOKENS.ink,
    shadowOffset: { width: 3, height: 3 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 4,
  },
  electionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: CIVIC_TOKENS.wireHairline,
    backgroundColor: CIVIC_TOKENS.canvas,
  },
  electionDate: {
    fontFamily: 'SpaceMono',
    fontSize: 9,
    color: CIVIC_TOKENS.inkMuted,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  electionBody: {
    flexDirection: 'row',
    padding: 14,
    gap: 14,
  },
  electionIconCol: {
    paddingTop: 2,
  },
  electionIcon: {
    width: 40,
    height: 40,
    borderWidth: 1.5,
    borderColor: CIVIC_TOKENS.ink,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: CIVIC_TOKENS.canvas,
  },
  electionTextCol: {
    flex: 1,
    gap: 4,
  },
  electionTitle: {
    fontFamily: 'SpaceGrotesk-Bold',
    fontSize: 16,
    color: CIVIC_TOKENS.ink,
    letterSpacing: -0.3,
  },
  electionDesc: {
    fontFamily: 'PlusJakartaSans',
    fontSize: 12,
    color: CIVIC_TOKENS.inkSecondary,
    lineHeight: 18,
  },
  electionFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: CIVIC_TOKENS.wireHairline,
    gap: 12,
  },
  electionMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  electionMetaText: {
    fontFamily: 'SpaceMono',
    fontSize: 9,
    color: CIVIC_TOKENS.inkMuted,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
});
