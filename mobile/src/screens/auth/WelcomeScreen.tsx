import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Check, LockKeyhole, ScanLine, Vote } from 'lucide-react-native';
import { Button } from '../../components/ui/Button';
import { BORDER, COLORS, FONTS, RADIUS, SHADOW, TYPE } from '../../theme';

export function WelcomeScreen() {
  const navigation = useNavigation<any>();
  return (
    <SafeAreaView style={styles.root}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.brand}>
          <View style={styles.brandIcon}>
            <Vote size={18} color={COLORS.paper} strokeWidth={2.5} />
          </View>
          <Text style={styles.brandText}>VoteKinetic</Text>
        </View>
        <View style={styles.hero}>
          <View style={styles.ballot}>
            <View style={styles.ballotTop}>
              <View style={styles.miniIcon}>
                <Vote size={20} color={COLORS.paper} strokeWidth={2.5} />
              </View>
              <View style={styles.lines}>
                <View style={styles.line} />
                <View style={[styles.line, { width: '65%', backgroundColor: COLORS.wireSubtle }]} />
              </View>
            </View>
            {[false, true, false].map((selected, index) => (
              <View key={index} style={[styles.choice, selected && styles.selected]}>
                <View style={[styles.radio, selected && styles.radioSelected]}>
                  {selected && <Check size={13} color={COLORS.paper} strokeWidth={3} />}
                </View>
                <View
                  style={[
                    styles.choiceLine,
                    {
                      width: index === 1 ? '55%' : '65%',
                      backgroundColor: selected ? COLORS.civicBlue : COLORS.wireSubtle,
                    },
                  ]}
                />
              </View>
            ))}
            <View style={styles.privacy}>
              <LockKeyhole size={12} color={COLORS.civicGreen} />
              <Text style={styles.privacyText}>Your choice stays private</Text>
            </View>
          </View>
        </View>
        <View style={styles.intro}>
          <Text style={TYPE.label}>Verified Digital Ballots</Text>
          <Text accessibilityRole="header" style={styles.title}>
            Your voice.{'\n'}Your choice.
          </Text>
          <Text style={[TYPE.body, styles.description]}>
            A simpler way to take part in the decisions that matter.
          </Text>
        </View>
        <View style={styles.features}>
          <View style={styles.feature}>
            <LockKeyhole size={18} color={COLORS.civicBlue} />
            <Text style={[TYPE.secondary, { color: COLORS.ink }]}>Private by design</Text>
          </View>
          <View style={styles.feature}>
            <ScanLine size={18} color={COLORS.civicBlue} />
            <Text style={[TYPE.secondary, { color: COLORS.ink }]}>A receipt for your records</Text>
          </View>
        </View>
        <View style={styles.buttons}>
          <Button size="lg" variant="primary" fullWidth onPress={() => navigation.navigate('Login')}>
            Sign in
          </Button>
          <Button size="lg" variant="secondary" fullWidth onPress={() => navigation.navigate('SignUp')}>
            Create an account
          </Button>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.canvas },
  content: { flexGrow: 1, width: '100%', maxWidth: 480, alignSelf: 'center', padding: 20 },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 8 },
  brandIcon: {
    width: 32,
    height: 32,
    borderRadius: RADIUS.small,
    backgroundColor: COLORS.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandText: { ...FONTS.displayBold, fontSize: 18, color: COLORS.ink, letterSpacing: -0.4 },
  hero: { alignItems: 'center', justifyContent: 'center', paddingVertical: 28, flexGrow: 1 },
  ballot: {
    width: 244,
    padding: 20,
    gap: 10,
    backgroundColor: COLORS.paper,
    borderRadius: RADIUS.card,
    borderWidth: BORDER.width,
    borderColor: COLORS.wire,
    ...SHADOW.lg,
  },
  ballotTop: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 4 },
  miniIcon: {
    backgroundColor: COLORS.ink,
    borderRadius: RADIUS.small,
    padding: 9,
  },
  lines: { flex: 1, gap: 7 },
  line: { height: 7, width: '90%', backgroundColor: COLORS.ink },
  choice: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 11,
    borderRadius: RADIUS.small,
    borderWidth: BORDER.thin,
    borderColor: COLORS.wireSubtle,
    backgroundColor: COLORS.canvas,
  },
  selected: { backgroundColor: COLORS.blueTint, borderColor: COLORS.civicBlue },
  radio: {
    width: 20,
    height: 20,
    borderRadius: RADIUS.small,
    borderWidth: BORDER.width,
    borderColor: COLORS.wire,
    backgroundColor: COLORS.paper,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioSelected: { backgroundColor: COLORS.civicBlue, borderColor: COLORS.ink },
  choiceLine: { height: 7 },
  privacy: { flexDirection: 'row', gap: 6, justifyContent: 'center', alignItems: 'center', marginTop: 4 },
  privacyText: {
    ...FONTS.monoBold,
    color: COLORS.civicGreen,
    fontSize: 9,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  intro: { gap: 10 },
  title: { ...TYPE.largeTitle, fontSize: 42, lineHeight: 44, letterSpacing: -1.6 },
  description: { color: COLORS.inkSecondary, maxWidth: 320 },
  features: { gap: 10, paddingVertical: 22 },
  feature: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  buttons: { gap: 10, marginTop: 'auto', paddingTop: 8 },
});
