import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { OptionButton } from '@/components/ui';
import type { Vendor } from '@/store/mockData';
import { FormSheet } from './FormSheet';

type Props = { visible: boolean; title: string; cta: string; vendors: Vendor[]; initial?: string; onClose: () => void; onPick: (id: string) => void };

/** "סגרנו!": choose which vendor was signed. */
export function CloseVendorSheet({ visible, title, cta, vendors, initial, onClose, onPick }: Props) {
  const [id, setId] = useState(initial);
  useEffect(() => {
    if (visible) setId(initial);
  }, [visible, initial]);
  return (
    <FormSheet visible={visible} title={title} onClose={onClose} onSave={() => id && onPick(id)} saveLabel={cta} cancelLabel="ביטול" canSave={!!id}>
      <View accessibilityRole="radiogroup" style={{ gap: 8 }}>
        {vendors.map((v) => (
          <OptionButton key={v.id} label={v.name} selected={id === v.id} onPress={() => setId(v.id)} />
        ))}
      </View>
    </FormSheet>
  );
}
