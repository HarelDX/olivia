import { router } from 'expo-router';
import { View } from 'react-native';
import { Icon } from '@/components/icons/Icon';
import { AppText, Button, Screen } from '@/components/ui';
import { fill, texts } from '@/content/texts';
import { useStore } from '@/store/MockStore';
import { colors, fonts } from '@/theme';

export default function KnowDone() {
  const { profile } = useStore();
  return (
    <Screen footer={<Button title={texts.continue} onPress={() => router.push('/onboarding/calendar')} />} style={{ justifyContent: 'center' }}>
      <View style={{ alignItems: 'center' }}>
        <View style={{ width: 140, height: 140, borderRadius: 70, backgroundColor: colors.beige, alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="heart" color={colors.primary} size={60} strokeWidth={1.4} />
        </View>
      </View>
      <View style={{ gap: 12, paddingTop: 16, paddingHorizontal: 8 }}>
        <AppText accessibilityRole="header" align="center" style={{ fontFamily: fonts.bold, fontSize: 28, lineHeight: 36 }}>
          {fill(texts.know.doneTitle, { name: profile.firstName })}
        </AppText>
        <AppText align="center" color="textSecondary" style={{ fontSize: 19, lineHeight: 29 }}>
          {texts.know.doneBody}
        </AppText>
      </View>
    </Screen>
  );
}
