import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Check, LockKeyhole, ScanLine, Vote } from 'lucide-react-native';
import { Button } from '../../components/ui/Button';
import { COLORS, FONTS, TYPE } from '../../theme';

export function WelcomeScreen() {
  const navigation = useNavigation<any>();
  return <SafeAreaView style={styles.root}>
    <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.brand}><Vote size={23} color={COLORS.civicBlue} /><Text style={styles.brandText}>VoteKinetic</Text></View>
      <View style={styles.hero}>
        <View style={styles.ballot}>
          <View style={styles.ballotTop}><View style={styles.miniIcon}><Vote size={24} color={COLORS.civicBlue} /></View><View style={styles.lines}><View style={styles.line} /><View style={[styles.line, { width: '65%' }]} /></View></View>
          {[false, true, false].map((selected, index) => <View key={index} style={[styles.choice, selected && styles.selected]}>
            <View style={[styles.radio, selected && styles.radioSelected]}>{selected && <Check size={14} color={COLORS.paper} strokeWidth={3} />}</View>
            <View style={[styles.choiceLine, { width: index === 1 ? '55%' : '65%', backgroundColor: selected ? '#BCD9F7' : COLORS.wireHairline }]} />
          </View>)}
          <View style={styles.privacy}><LockKeyhole size={12} color={COLORS.civicGreen} /><Text style={styles.privacyText}>Your choice stays private</Text></View>
        </View>
      </View>
      <View style={styles.intro}>
        <Text accessibilityRole="header" style={styles.title}>Your voice.{"\n"}Your choice.</Text>
        <Text style={[TYPE.body, styles.description]}>A simpler way to take part in the decisions that matter.</Text>
      </View>
      <View style={styles.features}>
        <View style={styles.feature}><LockKeyhole size={19} color={COLORS.civicBlue} /><Text style={TYPE.secondary}>Private by design</Text></View>
        <View style={styles.feature}><ScanLine size={19} color={COLORS.civicBlue} /><Text style={TYPE.secondary}>A receipt for your records</Text></View>
      </View>
      <View style={styles.buttons}>
        <Button size="lg" fullWidth onPress={() => navigation.navigate('Login')}>Sign in</Button>
        <Button size="lg" variant="ghost" fullWidth onPress={() => navigation.navigate('SignUp')}>Create an account</Button>
      </View>
    </ScrollView>
  </SafeAreaView>;
}
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.canvas },
  content: { flexGrow: 1, width: '100%', maxWidth: 480, alignSelf: 'center', padding: 24 },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 8 },
  brandText: { ...FONTS.sansSemiBold, fontSize: 18, color: COLORS.ink, letterSpacing: -0.4 },
  hero: { alignItems: 'center', justifyContent: 'center', paddingVertical: 32, flexGrow: 1 },
  ballot: { width: 238, padding: 22, gap: 12, backgroundColor: COLORS.paper, borderRadius: 28, borderCurve: 'continuous',
    transform: [{ rotate: '-5deg' }], shadowColor: '#163453', shadowOffset: { width: 0, height: 14 }, shadowOpacity: 0.1, shadowRadius: 28, elevation: 3 },
  ballotTop: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 6 },
  miniIcon: { backgroundColor: COLORS.blueTint, borderRadius: 13, padding: 10 },
  lines: { flex: 1, gap: 8 }, line: { height: 6, borderRadius: 3, width: '90%', backgroundColor: COLORS.wireHairline },
  choice: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 13, borderRadius: 12, backgroundColor: '#F7F7FA' },
  selected: { backgroundColor: COLORS.blueTint },
  radio: { width: 22, height: 22, borderRadius: 11, borderWidth: 1.5, borderColor: COLORS.wireSubtle, justifyContent: 'center', alignItems: 'center' },
  radioSelected: { backgroundColor: COLORS.civicBlue, borderColor: COLORS.civicBlue },
  choiceLine: { height: 7, borderRadius: 4 },
  privacy: { flexDirection: 'row', gap: 5, justifyContent: 'center', alignItems: 'center', marginTop: 4 },
  privacyText: { ...FONTS.sansMedium, color: COLORS.civicGreen, fontSize: 10 },
  intro: { gap: 14 },
  title: { ...TYPE.largeTitle, fontSize: 44, lineHeight: 48, letterSpacing: -1.8 },
  description: { color: COLORS.inkSecondary, maxWidth: 310 },
  features: { gap: 14, paddingVertical: 26 },
  feature: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  buttons: { gap: 4, marginTop: 'auto', paddingTop: 8 },
});
