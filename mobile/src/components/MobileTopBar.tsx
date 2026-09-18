import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { User, ArrowLeft } from 'lucide-react-native';
import { CIVIC_TOKENS } from '../fonts/loadFonts';

export interface MobileTopBarAction {
  iconNode: React.ReactNode;
  onPress?: () => void;
  badge?: boolean;
}

interface MobileTopBarProps {
  title?: string;
  actions?: MobileTopBarAction[];
  showLogo?: boolean;
  onLogoPress?: () => void;
  onBack?: () => void;
}

export const MobileTopBar: React.FC<MobileTopBarProps> = ({
  title = 'VOTEKINETIC',
  actions,
  showLogo = true,
  onLogoPress,
  onBack,
}) => {
  const insets = useSafeAreaInsets();

  const defaultActions: MobileTopBarAction[] = [
    {
      iconNode: <User size={18} color={CIVIC_TOKENS.ink} />,
    },
  ];

  const resolvedActions = actions || defaultActions;

  return (
    <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
      <View style={styles.inner}>
        <View style={styles.leftGroup}>
          {onBack && (
            <TouchableOpacity
              style={styles.backButton}
              onPress={onBack}
              activeOpacity={0.7}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <ArrowLeft size={16} color={CIVIC_TOKENS.ink} />
            </TouchableOpacity>
          )}

          <TouchableOpacity
            style={styles.brandWrap}
            onPress={onLogoPress}
            disabled={!onLogoPress}
            activeOpacity={onLogoPress ? 0.7 : 1}
          >
            {showLogo && (
              <View style={styles.monogram}>
                <Text style={styles.monogramText}>VK</Text>
              </View>
            )}
            <Text style={styles.title} numberOfLines={1}>
              {title}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.actionsWrap}>
          {resolvedActions.map((action, i) => (
            <TouchableOpacity
              key={i}
              onPress={action.onPress}
              style={styles.actionButton}
              activeOpacity={0.7}
            >
              {action.iconNode}
              {action.badge && <View style={styles.badge} />}
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    backgroundColor: CIVIC_TOKENS.paper,
    borderBottomWidth: 2,
    borderBottomColor: CIVIC_TOKENS.ink,
    zIndex: 50,
  },
  inner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 10,
  },
  leftGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  backButton: {
    width: 32,
    height: 32,
    borderWidth: 1,
    borderColor: CIVIC_TOKENS.ink,
    backgroundColor: CIVIC_TOKENS.canvas,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  monogram: {
    width: 28,
    height: 28,
    backgroundColor: CIVIC_TOKENS.ink,
    borderWidth: 1,
    borderColor: CIVIC_TOKENS.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  monogramText: {
    fontFamily: 'SpaceGrotesk-Bold',
    fontSize: 11,
    color: CIVIC_TOKENS.paper,
  },
  title: {
    fontFamily: 'SpaceGrotesk-Bold',
    fontSize: 16,
    letterSpacing: 0.5,
    color: CIVIC_TOKENS.ink,
    textTransform: 'uppercase',
  },
  actionsWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  actionButton: {
    width: 32,
    height: 32,
    borderWidth: 1,
    borderColor: CIVIC_TOKENS.ink,
    backgroundColor: CIVIC_TOKENS.canvas,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -4,
    width: 8,
    height: 8,
    backgroundColor: CIVIC_TOKENS.civicRed,
    borderWidth: 1,
    borderColor: CIVIC_TOKENS.paper,
  },
});
