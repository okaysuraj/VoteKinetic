import { goBack } from '../../navigation/helpers';
import { Linking, Platform, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Eye, Languages, Move, Type } from 'lucide-react-native';
import { useInterfacePreferences } from '../../context/InterfacePreferences';
import { Screen } from '../../components/ui/Screen';
import { Card } from '../../components/ui/Card';
import { ListRow } from '../../components/ui/ListRow';
import { Button } from '../../components/ui/Button';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { COLORS, TYPE } from '../../theme';

export function AccessibilityLanguageScreen() {
  const navigation = useNavigation<any>();
  const preferences = useInterfacePreferences();
  return <Screen title="Make yourself at home." subtitle="VoteKinetic follows your device’s accessibility preferences." onBack={() => goBack(navigation)}>
    <Card title="Display & motion">
      <ListRow title="Reduce motion" subtitle="Gentler feedback with less movement" icon={<Move size={20} color={COLORS.civicBlue} />}
        trailing={<StatusBadge status={preferences.reduceMotion ? 'verified' : 'neutral'} label={preferences.reduceMotion ? 'On' : 'Off'} showDot={false} />} />
      <ListRow title="Reduce transparency" subtitle="Solid navigation surfaces for clarity" icon={<Eye size={20} color={COLORS.civicBlue} />}
        trailing={<StatusBadge status={preferences.reduceTransparency ? 'verified' : 'neutral'} label={preferences.reduceTransparency ? 'On' : 'Off'} showDot={false} />} />
      <ListRow title="Increase contrast" subtitle="Stronger separation around navigation" icon={<Eye size={20} color={COLORS.civicBlue} />}
        trailing={<StatusBadge status={preferences.highContrast ? 'verified' : 'neutral'} label={preferences.highContrast ? 'On' : 'Off'} showDot={false} />} last />
    </Card>
    <Card title="Text size"><ListRow title="Your size. Your comfort." subtitle="Text follows the size you set on your device. Change it in your display or accessibility settings."
      icon={<Type size={20} color={COLORS.civicBlue} />} last /></Card>
    <Card title="Language"><ListRow title="English" subtitle="The app currently displays in English. Election titles and candidate information appear as provided by your organization."
      icon={<Languages size={20} color={COLORS.civicBlue} />} last /></Card>
    {Platform.OS !== 'web' ? <Button variant="secondary" onPress={() => { void Linking.openSettings(); }}>Open device settings</Button>
      : <View style={{ paddingHorizontal: 4 }}><Text style={TYPE.secondary}>Change motion, contrast, text size, and screen reader preferences in your browser or device settings.</Text></View>}
  </Screen>;
}
