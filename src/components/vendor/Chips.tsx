import { Pressable, View } from 'react-native';
import { AppText } from '@/components/ui';
import { colors, fonts } from '@/theme';

type Props = { options: { key: string; label: string }[]; value: string; onChange: (k: string) => void; label?: string; filled?: boolean };

/** Pill selector (venue picker in the checklist, vendor-type filter). */
export function Chips({ options, value, onChange, label, filled }: Props) {
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 6 }}>
      {label ? <AppText color="accentText" style={{ fontFamily: fonts.semibold, fontSize: 14 }}>{label}</AppText> : null}
      {options.map((o) => {
        const on = o.key === value;
        return (
          <Pressable
            key={o.key}
            accessibilityRole="radio"
            accessibilityState={{ selected: on }}
            onPress={() => onChange(o.key)}
            style={{
              minHeight: 40,
              justifyContent: 'center',
              paddingHorizontal: 14,
              borderRadius: 20,
              borderWidth: on && !filled ? 1.5 : 1,
              borderColor: on ? colors.primary : colors.inputBorder,
              backgroundColor: on ? (filled ? colors.primary : colors.beige) : colors.card,
            }}
          >
            <AppText color={on && filled ? 'onPrimary' : 'text'} style={{ fontSize: 14, fontFamily: on ? fonts.bold : fonts.regular }}>
              {o.label}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}
