import { AppText, Screen } from '@/components/ui';
import { texts } from '@/content/texts';
import { fonts } from '@/theme';

// Content for this tab is not defined in the brief yet (open question in docs/PLAN.md).
export default function PersonalScreen() {
  return (
    <Screen edges={['top']}>
      <AppText accessibilityRole="header" style={{ fontFamily: fonts.bold, fontSize: 28 }}>
        {texts.tabs.personal}
      </AppText>
    </Screen>
  );
}
