import { Pressable, View } from 'react-native';
import { Icon, type IconName } from '@/components/icons/Icon';
import { AppText } from '@/components/ui';
import { texts } from '@/content/texts';
import { colors, fonts } from '@/theme';

export type SubTab<K extends string> = { key: K; label: string; icon: IconName };

type Props<K extends string> = { tabs: SubTab<K>[]; active: K; onChange: (k: K) => void };

/** Segmented tabs inside a vendor task: הספקים · צ'קליסט · השוואה · תקציב · חוזה. */
export function SubTabs<K extends string>({ tabs, active, onChange }: Props<K>) {
  return (
    <View
      accessibilityRole="tablist"
      accessibilityLabel={texts.vendorTask.tabsLabel}
      style={{ flexDirection: 'row', gap: 2, backgroundColor: colors.headerCard, borderRadius: 18, padding: 4 }}
    >
      {tabs.map((t) => {
        const on = t.key === active;
        return (
          <Pressable
            key={t.key}
            accessibilityRole="tab"
            accessibilityState={{ selected: on }}
            accessibilityLabel={t.label}
            onPress={() => onChange(t.key)}
            style={{
              flex: 1,
              minHeight: 52,
              borderRadius: 14,
              alignItems: 'center',
              justifyContent: 'center',
              gap: 3,
              paddingVertical: 6,
              backgroundColor: on ? colors.card : 'transparent',
              ...(on ? { shadowColor: colors.text, shadowOpacity: 0.12, shadowRadius: 3, shadowOffset: { width: 0, height: 1 }, elevation: 1 } : null),
            }}
          >
            <Icon name={t.icon} color={on ? colors.primary : colors.taupe} size={20} />
            <AppText color={on ? 'text' : 'accentText'} style={{ fontSize: 13, fontFamily: on ? fonts.bold : fonts.semibold }}>
              {t.label}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}
