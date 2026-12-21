import { Pressable } from 'react-native';
import { AppText } from '@/components/ui';
import { fonts } from '@/theme';

export function DashedButton({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={{ minHeight: 52, alignItems: 'center', justifyContent: 'center', borderWidth: 1.5, borderStyle: 'dashed', borderColor: '#C9B9A8', borderRadius: 18 }}
    >
      <AppText color="accentText" style={{ fontFamily: fonts.bold, fontSize: 16 }}>{label}</AppText>
    </Pressable>
  );
}
