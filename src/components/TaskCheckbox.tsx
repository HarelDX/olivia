import { Pressable, View } from 'react-native';
import { Icon } from '@/components/icons/Icon';
import { colors } from '@/theme';

/** Rounded-square checkbox from the task list; 44px touch area around a 22px box. */
export function TaskCheckbox({ checked, onToggle, label }: { checked: boolean; onToggle: () => void; label: string }) {
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked }}
      accessibilityLabel={label}
      onPress={onToggle}
      hitSlop={6}
      style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center', marginHorizontal: -11 }}
    >
      <View
        style={{
          width: 22,
          height: 22,
          borderRadius: 7,
          borderWidth: 1.8,
          borderColor: colors.taupe,
          backgroundColor: checked ? colors.taupe : 'transparent',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {checked && <Icon name="check" color={colors.onPrimary} size={16} strokeWidth={2.4} />}
      </View>
    </Pressable>
  );
}
