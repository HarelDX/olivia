import { router } from 'expo-router';
import { Pressable } from 'react-native';
import { texts } from '@/content/texts';
import { fonts } from '@/theme';
import { AppText } from './AppText';

export function BackLink({ label = texts.back, onPress }: { label?: string; onPress?: () => void }) {
  return (
    <Pressable
      accessibilityRole="link"
      accessibilityLabel={label.replace('→', '').trim()}
      onPress={onPress ?? (() => (router.canGoBack() ? router.back() : router.replace('/')))}
      style={{ minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start', marginTop: -12 }}
      hitSlop={8}
    >
      <AppText color="accentText" style={{ fontFamily: fonts.semibold, fontSize: 15 }}>
        {label}
      </AppText>
    </Pressable>
  );
}
