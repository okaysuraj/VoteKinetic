import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { CIVIC_TOKENS } from '../../fonts/loadFonts';

export const SplashScreen = () => {
  const navigation = useNavigation<any>();
  const logoScale = useRef(new Animated.Value(0.8)).current;
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const taglineOpacity = useRef(new Animated.Value(0)).current;
  const taglineTranslateY = useRef(new Animated.Value(12)).current;

  useEffect(() => {
    // Entrance animation
    Animated.sequence([
      Animated.parallel([
        Animated.timing(logoOpacity, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.spring(logoScale, {
          toValue: 1,
          tension: 80,
          friction: 8,
          useNativeDriver: true,
        }),
      ]),
      Animated.parallel([
        Animated.timing(taglineOpacity, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(taglineTranslateY, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
      ]),
    ]).start();

    // Navigate to Login after 2s
    const timer = setTimeout(() => {
      navigation.reset({
        index: 0,
        routes: [{ name: 'Login' }],
      });
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.logoContainer,
          {
            opacity: logoOpacity,
            transform: [{ scale: logoScale }],
          },
        ]}
      >
        <View style={styles.logoBlock}>
          <Text style={styles.logoText}>VK</Text>
        </View>
      </Animated.View>

      <Animated.View
        style={{
          opacity: taglineOpacity,
          transform: [{ translateY: taglineTranslateY }],
        }}
      >
        <Text style={styles.title}>VOTEKINETIC</Text>
        <Text style={styles.subtitle}>SECURE DEMOCRATIC INFRASTRUCTURE</Text>
      </Animated.View>

      <View style={styles.footer}>
        <View style={styles.statusDot} />
        <Text style={styles.footerText}>INITIALIZING SECURE SESSION</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: CIVIC_TOKENS.canvas,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoContainer: {
    marginBottom: 24,
  },
  logoBlock: {
    width: 72,
    height: 72,
    backgroundColor: CIVIC_TOKENS.ink,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: CIVIC_TOKENS.ink,
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 4,
  },
  logoText: {
    fontFamily: 'SpaceGrotesk-Bold',
    fontSize: 28,
    color: CIVIC_TOKENS.paper,
    letterSpacing: -1,
  },
  title: {
    fontFamily: 'SpaceGrotesk-Bold',
    fontSize: 22,
    color: CIVIC_TOKENS.ink,
    textAlign: 'center',
    letterSpacing: 4,
  },
  subtitle: {
    fontFamily: 'SpaceMono',
    fontSize: 9,
    color: CIVIC_TOKENS.inkMuted,
    textAlign: 'center',
    letterSpacing: 2,
    marginTop: 8,
    textTransform: 'uppercase',
  },
  footer: {
    position: 'absolute',
    bottom: 48,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: CIVIC_TOKENS.civicGreen,
  },
  footerText: {
    fontFamily: 'SpaceMono',
    fontSize: 9,
    color: CIVIC_TOKENS.inkMuted,
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
});
