import type { ReactNode } from 'react';
import { KeyboardAvoidingView, Modal, Platform, ScrollView, View } from 'react-native';
import { AppText, Button } from '@/components/ui';
import { colors, fonts } from '@/theme';

type Props = {
  visible: boolean;
  title: string;
  onClose: () => void;
  onSave: () => void;
  saveLabel: string;
  cancelLabel: string;
  canSave: boolean;
  children: ReactNode;
};

/** Bottom sheet with a form, shared by the add-vendor and add-payment flows. */
export function FormSheet({ visible, title, onClose, onSave, saveLabel, cancelLabel, canSave, children }: Props) {
  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1, backgroundColor: 'rgba(61,52,46,0.35)', justifyContent: 'flex-end' }}>
        <View style={{ backgroundColor: colors.background, borderTopLeftRadius: 24, borderTopRightRadius: 24, maxHeight: '92%', width: '100%', maxWidth: 520, alignSelf: 'center' }}>
          <ScrollView contentContainerStyle={{ gap: 14, padding: 20 }} keyboardShouldPersistTaps="handled">
            <AppText accessibilityRole="header" style={{ fontFamily: fonts.bold, fontSize: 22 }}>{title}</AppText>
            {children}
            <Button title={saveLabel} disabled={!canSave} onPress={onSave} />
            <Button title={cancelLabel} variant="link" onPress={onClose} />
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}
