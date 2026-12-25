import { ScrollView, StyleSheet, View, type ViewProps } from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';
import { colors } from '@/theme';

type Props = ViewProps & {
  scroll?: boolean;
  /** Screens inside the tab bar skip the bottom inset. */
  edges?: Edge[];
  /** Pinned to the bottom, outside the scroll area (main CTA). */
  footer?: React.ReactNode;
};

/** Storyboard frame: cream background, 20px sides, 16px gaps. */
export function Screen({ scroll = true, edges = ['top', 'bottom'], style, children, footer, ...rest }: Props) {
  const content = (
    <View style={[styles.content, style]} {...rest}>
      {children}
    </View>
  );
  return (
    <SafeAreaView edges={edges} style={styles.root}>
      {scroll ? (
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          {content}
        </ScrollView>
      ) : (
        content
      )}
      {footer ? <View style={styles.footer}>{footer}</View> : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  scroll: { flexGrow: 1 },
  content: { flex: 1, paddingTop: 28, paddingHorizontal: 20, paddingBottom: 16, gap: 16 },
  footer: { paddingHorizontal: 20, paddingBottom: 24, paddingTop: 8, gap: 6 },
});
