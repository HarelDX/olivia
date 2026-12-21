import { useLocalSearchParams } from 'expo-router';
import { AppText, BackLink, Screen } from '@/components/ui';
import { fonts } from '@/theme';

/** Mockup placeholder for screens that are not in the storyboard yet. */
export default function Soon() {
  const { title } = useLocalSearchParams<{ title?: string }>();
  return (
    <Screen>
      <BackLink />
      <AppText accessibilityRole="header" style={{ fontFamily: fonts.bold, fontSize: 28 }}>
        {title ?? ''}
      </AppText>
    </Screen>
  );
}
