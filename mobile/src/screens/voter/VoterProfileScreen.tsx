import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  StyleSheet,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  User,
  Mail,
  Shield,
  LogOut,
  ChevronRight,
  Bell,
  Fingerprint,
  Clock,
  Edit3,
  Check,
  X,
} from 'lucide-react-native';
import { useAuth } from '../../context/AuthContext';
import { userApi } from '../../api/client';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { BrutalistInput } from '../../components/ui/BrutalistInput';
import { CIVIC_TOKENS } from '../../fonts/loadFonts';

export const VoterProfileScreen = () => {
  const navigation = useNavigation<any>();
  const { user, role, logout } = useAuth();
  const queryClient = useQueryClient();
  const [editingName, setEditingName] = useState(false);
  const [newDisplayName, setNewDisplayName] = useState('');

  const { data: profileData, isLoading } = useQuery({
    queryKey: ['profile'],
    queryFn: () => userApi.getProfile(user!),
    enabled: !!user,
  });

  const updateMutation = useMutation({
    mutationFn: (displayName: string) => userApi.updateProfile(user!, { displayName }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['profile'] });
      setEditingName(false);
    },
  });

  const profile = profileData?.user || profileData || null;
  const displayName = profile?.displayName || user?.email?.split('@')[0] || 'Citizen';
  const email = profile?.email || user?.email || '';
  const createdAt = profile?.createdAt ? new Date(profile.createdAt).toLocaleDateString() : '—';

  const handleLogout = () => {
    Alert.alert(
      'END SESSION',
      'Terminate your authenticated session?',
      [
        { text: 'CANCEL', style: 'cancel' },
        { text: 'LOGOUT', style: 'destructive', onPress: logout },
      ]
    );
  };

  const menuItems = [
    {
      icon: <Bell size={16} color={CIVIC_TOKENS.ink} />,
      label: 'NOTIFICATIONS',
      meta: 'Manage alerts & preferences',
      screen: 'NotificationsInbox',
    },
    {
      icon: <Shield size={16} color={CIVIC_TOKENS.ink} />,
      label: 'SECURITY & SESSIONS',
      meta: 'Active sessions, biometrics',
      screen: 'SecuritySessionManagement',
    },
    {
      icon: <Fingerprint size={16} color={CIVIC_TOKENS.ink} />,
      label: 'BIOMETRIC SETUP',
      meta: 'Face ID, fingerprint config',
      screen: 'BiometricSetup',
    },
    {
      icon: <Clock size={16} color={CIVIC_TOKENS.ink} />,
      label: 'ACTIVITY LOGS',
      meta: 'Full audit trail',
      screen: 'VoterActivityLogs',
    },
  ];

  return (
    <View style={styles.root}>
      <MobileTopBar title="CITIZEN PROFILE" />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {isLoading ? (
          <View style={styles.stateContainer}>
            <ActivityIndicator size="small" color={CIVIC_TOKENS.ink} />
            <Text style={styles.stateText}>LOADING PROFILE...</Text>
          </View>
        ) : (
          <>
            {/* Identity Card */}
            <CivicCard
              headerPrefix="// IDENTITY"
              title="CITIZEN RECORD"
              headerRight={<StatusStamp status="verified" size="sm" />}
              shadow="lg"
              style={styles.card}
            >
              <View style={styles.identityContent}>
                {/* Avatar */}
                <View style={styles.avatarRow}>
                  <View style={styles.avatar}>
                    <User size={28} color={CIVIC_TOKENS.paper} />
                  </View>
                  <View style={styles.avatarTextBlock}>
                    {editingName ? (
                      <View style={styles.editRow}>
                        <View style={{ flex: 1 }}>
                          <BrutalistInput
                            value={newDisplayName}
                            onChangeText={setNewDisplayName}
                            placeholder="Enter display name"
                            autoFocus
                          />
                        </View>
                        <TouchableOpacity
                          style={styles.editActionBtn}
                          onPress={() => updateMutation.mutate(newDisplayName)}
                        >
                          <Check size={16} color={CIVIC_TOKENS.civicGreen} />
                        </TouchableOpacity>
                        <TouchableOpacity
                          style={styles.editActionBtn}
                          onPress={() => setEditingName(false)}
                        >
                          <X size={16} color={CIVIC_TOKENS.civicRed} />
                        </TouchableOpacity>
                      </View>
                    ) : (
                      <View style={styles.nameRow}>
                        <Text style={styles.displayName}>{displayName.toUpperCase()}</Text>
                        <TouchableOpacity
                          onPress={() => {
                            setNewDisplayName(displayName);
                            setEditingName(true);
                          }}
                        >
                          <Edit3 size={14} color={CIVIC_TOKENS.inkMuted} />
                        </TouchableOpacity>
                      </View>
                    )}
                    <StatusStamp
                      status="neutral"
                      label={role || 'VOTER'}
                      size="sm"
                      showDot={false}
                    />
                  </View>
                </View>

                {/* Info Grid */}
                <View style={styles.infoGrid}>
                  <View style={styles.infoItem}>
                    <Text style={styles.infoLabel}>EMAIL</Text>
                    <View style={styles.infoValueRow}>
                      <Mail size={12} color={CIVIC_TOKENS.inkMuted} />
                      <Text style={styles.infoValue} numberOfLines={1}>
                        {email}
                      </Text>
                    </View>
                  </View>
                  <View style={styles.infoItem}>
                    <Text style={styles.infoLabel}>MEMBER SINCE</Text>
                    <View style={styles.infoValueRow}>
                      <Clock size={12} color={CIVIC_TOKENS.inkMuted} />
                      <Text style={styles.infoValue}>{createdAt}</Text>
                    </View>
                  </View>
                  <View style={styles.infoItem}>
                    <Text style={styles.infoLabel}>FIREBASE UID</Text>
                    <Text style={styles.infoValueMono} numberOfLines={1}>
                      {user?.uid?.substring(0, 20)}...
                    </Text>
                  </View>
                </View>
              </View>
            </CivicCard>

            {/* Quick Actions Menu */}
            <CivicCard
              headerPrefix="// MENU"
              title="ACCOUNT SETTINGS"
              shadow="sm"
              style={styles.card}
            >
              <View style={styles.menuList}>
                {menuItems.map((item, index) => (
                  <TouchableOpacity
                    key={item.screen}
                    style={[
                      styles.menuItem,
                      index < menuItems.length - 1 && styles.menuItemBorder,
                    ]}
                    onPress={() => navigation.navigate(item.screen)}
                    activeOpacity={0.7}
                  >
                    <View style={styles.menuIcon}>{item.icon}</View>
                    <View style={styles.menuTextBlock}>
                      <Text style={styles.menuLabel}>{item.label}</Text>
                      <Text style={styles.menuMeta}>{item.meta}</Text>
                    </View>
                    <ChevronRight size={14} color={CIVIC_TOKENS.inkMuted} />
                  </TouchableOpacity>
                ))}
              </View>
            </CivicCard>

            {/* Logout */}
            <BrutalistButton
              variant="danger"
              size="lg"
              fullWidth
              onPress={handleLogout}
              iconLeft={<LogOut size={16} color="#FFFFFF" />}
              style={styles.logoutBtn}
            >
              END SESSION
            </BrutalistButton>

            <Text style={styles.footerText}>
              VOTEKINETIC v1.0.0 • SOVEREIGN-LAYER ENCRYPTED
            </Text>

            <View style={{ height: 80 }} />
          </>
        )}
      </ScrollView>

      <MobileBottomNav
        role="voter"
        currentScreen="VoterProfile"
        onNavigate={(screen) => navigation.navigate(screen)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: CIVIC_TOKENS.canvas },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: 16, paddingTop: 20 },
  card: { marginBottom: 16 },

  stateContainer: { alignItems: 'center', paddingVertical: 60, gap: 10 },
  stateText: {
    fontFamily: 'SpaceMono',
    fontSize: 10,
    color: CIVIC_TOKENS.inkMuted,
    letterSpacing: 2,
    textTransform: 'uppercase',
  },

  // Identity
  identityContent: { gap: 20 },
  avatarRow: { flexDirection: 'row', gap: 16, alignItems: 'center' },
  avatar: {
    width: 56,
    height: 56,
    backgroundColor: CIVIC_TOKENS.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarTextBlock: { flex: 1, gap: 6 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  displayName: {
    fontFamily: 'SpaceGrotesk-Bold',
    fontSize: 20,
    color: CIVIC_TOKENS.ink,
    letterSpacing: 0.5,
  },
  editRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  editActionBtn: {
    width: 32,
    height: 32,
    borderWidth: 1,
    borderColor: CIVIC_TOKENS.wireSubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Info Grid
  infoGrid: { gap: 12 },
  infoItem: { gap: 4 },
  infoLabel: {
    fontFamily: 'SpaceMono-Bold',
    fontSize: 9,
    color: CIVIC_TOKENS.inkMuted,
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  infoValueRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  infoValue: {
    fontFamily: 'PlusJakartaSans-Medium',
    fontSize: 13,
    color: CIVIC_TOKENS.ink,
    flex: 1,
  },
  infoValueMono: {
    fontFamily: 'SpaceMono',
    fontSize: 11,
    color: CIVIC_TOKENS.inkSecondary,
  },

  // Menu
  menuList: { gap: 0 },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingVertical: 14,
  },
  menuItemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: CIVIC_TOKENS.wireHairline,
  },
  menuIcon: {
    width: 36,
    height: 36,
    borderWidth: 1.5,
    borderColor: CIVIC_TOKENS.ink,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: CIVIC_TOKENS.canvas,
  },
  menuTextBlock: { flex: 1, gap: 2 },
  menuLabel: {
    fontFamily: 'SpaceGrotesk-Bold',
    fontSize: 12,
    color: CIVIC_TOKENS.ink,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  menuMeta: {
    fontFamily: 'PlusJakartaSans',
    fontSize: 11,
    color: CIVIC_TOKENS.inkMuted,
  },

  // Logout
  logoutBtn: { marginBottom: 20 },
  footerText: {
    fontFamily: 'SpaceMono',
    fontSize: 9,
    color: CIVIC_TOKENS.inkMuted,
    textAlign: 'center',
    letterSpacing: 1.5,
    marginBottom: 8,
  },
});
