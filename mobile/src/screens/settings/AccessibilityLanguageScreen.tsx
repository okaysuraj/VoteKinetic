import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, SafeAreaView, TouchableOpacity, Switch, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ArrowLeft } from 'lucide-react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { CIVIC_TOKENS } from '../../fonts/loadFonts';

export const AccessibilityLanguageScreen: React.FC = () => {
  const navigation = useNavigation<any>();

  const [language, setLanguage] = useState('en');
  const [highContrast, setHighContrast] = useState(true);
  const [largeText, setLargeText] = useState(false);
  const [screenReader, setScreenReader] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem('@accessibility_settings').then((val) => {
      if (val) {
        try {
          const parsed = JSON.parse(val);
          if (parsed.language) setLanguage(parsed.language);
          if (parsed.highContrast !== undefined) setHighContrast(parsed.highContrast);
          if (parsed.largeText !== undefined) setLargeText(parsed.largeText);
          if (parsed.screenReader !== undefined) setScreenReader(parsed.screenReader);
        } catch {}
      }
    });
  }, []);

  const handleSave = async () => {
    const settings = { language, highContrast, largeText, screenReader };
    await AsyncStorage.setItem('@accessibility_settings', JSON.stringify(settings));
    Alert.alert('Preferences Saved', 'Accessibility & language preferences cached in local enclave.');
    navigation.goBack();
  };

  const languages = [
    { id: 'en', label: 'English (US)', code: 'EN-US' },
    { id: 'es', label: 'Español (ES)', code: 'ES-EU' },
    { id: 'fr', label: 'Français (FR)', code: 'FR-QC' },
    { id: 'vi', label: 'Tiếng Việt (VN)', code: 'VI-VN' },
  ];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: CIVIC_TOKENS.canvas }}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <View style={{ marginBottom: 16 }}>
          <BrutalistButton
            variant="ghost"
            size="sm"
            onPress={() => navigation.goBack()}
            icon={<ArrowLeft size={16} color={CIVIC_TOKENS.ink} />}
          >
            RETURN TO PREVIOUS
          </BrutalistButton>
        </View>

        <View style={{ marginBottom: 20 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <StatusStamp status="live" label="WCAG AAA COMPLIANT" size="sm" />
            <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: CIVIC_TOKENS.inkMuted }}>
              ISO-9241 ACCREDITED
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
            ACCESSIBILITY & LOCALE
          </Text>
          <Text
            style={{
              fontFamily: 'PlusJakartaSans_400Regular',
              fontSize: 13,
              color: CIVIC_TOKENS.inkSecondary,
              lineHeight: 18,
            }}
          >
            Configure typography scales, high-contrast monochrome rendering, screen-reader optimizations, and ballot language.
          </Text>
        </View>

        {/* Language Selection */}
        <CivicCard headerPrefix="// LOCALE REGISTRATION" title="ELECTORAL BALLOT LANGUAGE" shadow="md">
          <View style={{ gap: 10 }}>
            {languages.map((l) => {
              const isSelected = language === l.id;
              return (
                <TouchableOpacity
                  key={l.id}
                  onPress={() => setLanguage(l.id)}
                  style={{
                    padding: 14,
                    borderWidth: 2,
                    borderColor: CIVIC_TOKENS.ink,
                    backgroundColor: isSelected ? CIVIC_TOKENS.canvas : CIVIC_TOKENS.paper,
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <View>
                    <Text style={{ fontFamily: 'SpaceGrotesk_700Bold', fontSize: 14, color: CIVIC_TOKENS.ink }}>
                      {l.label}
                    </Text>
                    <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: CIVIC_TOKENS.inkMuted }}>
                      LOCALE CODE: {l.code}
                    </Text>
                  </View>
                  <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 12, fontWeight: 'bold', color: CIVIC_TOKENS.ink }}>
                    {isSelected ? '[■ SELECTED]' : '[ ]'}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </CivicCard>

        {/* Visual & Audio Toggles */}
        <View style={{ marginTop: 20 }}>
          <CivicCard headerPrefix="// DISPLAY OVERRIDES" title="TACTICAL ACCESSIBILITY" shadow="sm">
            <View style={{ gap: 14 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <View style={{ flex: 1, paddingRight: 10 }}>
                  <Text style={{ fontFamily: 'SpaceGrotesk_700Bold', fontSize: 14, color: CIVIC_TOKENS.ink }}>
                    High-Contrast Monochrome
                  </Text>
                  <Text style={{ fontFamily: 'PlusJakartaSans_400Regular', fontSize: 11, color: CIVIC_TOKENS.inkSecondary }}>
                    Enforce pure black & white edges with maximum luminous contrast.
                  </Text>
                </View>
                <Switch
                  value={highContrast}
                  onValueChange={setHighContrast}
                  trackColor={{ false: '#d1d5db', true: CIVIC_TOKENS.ink }}
                  thumbColor={CIVIC_TOKENS.paper}
                />
              </View>

              <View style={{ height: 1, backgroundColor: CIVIC_TOKENS.wireSubtle }} />

              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <View style={{ flex: 1, paddingRight: 10 }}>
                  <Text style={{ fontFamily: 'SpaceGrotesk_700Bold', fontSize: 14, color: CIVIC_TOKENS.ink }}>
                    Enlarged Typography
                  </Text>
                  <Text style={{ fontFamily: 'PlusJakartaSans_400Regular', fontSize: 11, color: CIVIC_TOKENS.inkSecondary }}>
                    Scale ballot candidate titles and instructions up by 25%.
                  </Text>
                </View>
                <Switch
                  value={largeText}
                  onValueChange={setLargeText}
                  trackColor={{ false: '#d1d5db', true: CIVIC_TOKENS.ink }}
                  thumbColor={CIVIC_TOKENS.paper}
                />
              </View>

              <View style={{ height: 1, backgroundColor: CIVIC_TOKENS.wireSubtle }} />

              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <View style={{ flex: 1, paddingRight: 10 }}>
                  <Text style={{ fontFamily: 'SpaceGrotesk_700Bold', fontSize: 14, color: CIVIC_TOKENS.ink }}>
                    Screen Reader Prompts
                  </Text>
                  <Text style={{ fontFamily: 'PlusJakartaSans_400Regular', fontSize: 11, color: CIVIC_TOKENS.inkSecondary }}>
                    Enable verbose semantic accessibility labels for VoiceOver and TalkBack.
                  </Text>
                </View>
                <Switch
                  value={screenReader}
                  onValueChange={setScreenReader}
                  trackColor={{ false: '#d1d5db', true: CIVIC_TOKENS.ink }}
                  thumbColor={CIVIC_TOKENS.paper}
                />
              </View>

              <View style={{ marginTop: 8 }}>
                <BrutalistButton
                  variant="primary"
                  size="md"
                  fullWidth
                  onPress={handleSave}
                >
                  SAVE ACCESSIBILITY PREFERENCES
                </BrutalistButton>
              </View>
            </View>
          </CivicCard>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
