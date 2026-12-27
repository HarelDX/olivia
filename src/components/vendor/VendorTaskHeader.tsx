import { View } from 'react-native';
import { Icon } from '@/components/icons/Icon';
import { AppText, ProgressBar } from '@/components/ui';
import { texts } from '@/content/texts';
import { colors, fonts } from '@/theme';

type Props = { title: string; subtitle: string; progressLabel?: string; progress?: number };

/** Warm header card used by every vendor task (storyboard: האולמות / הספקים). */
export function VendorTaskHeader({ title, subtitle, progressLabel, progress }: Props) {
  return (
    <View style={{ backgroundColor: colors.headerCard, borderRadius: 22, paddingVertical: 14, paddingHorizontal: 16, gap: 6 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <AppText color="textSecondary" style={{ fontSize: 14 }}>{texts.vendorTask.journey}</AppText>
        <Icon name="heart" color={colors.taupe} size={20} strokeWidth={1.8} />
      </View>
      <AppText accessibilityRole="header" color="warmDark" style={{ fontFamily: fonts.bold, fontSize: 26, lineHeight: 32 }}>
        {title}
      </AppText>
      <AppText color="accentText" style={{ fontSize: 14, lineHeight: 20 }}>{subtitle}</AppText>
      {progressLabel !== undefined && progress !== undefined && (
        <>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingTop: 4 }}>
            <AppText color="accentText" style={{ fontSize: 13 }}>{progressLabel}</AppText>
            <AppText color="accentText" style={{ fontSize: 13, fontFamily: fonts.bold }}>{progress}%</AppText>
          </View>
          <View style={{ backgroundColor: colors.line, borderRadius: 3 }}>
            <ProgressBar value={progress} height={6} />
          </View>
        </>
      )}
    </View>
  );
}
