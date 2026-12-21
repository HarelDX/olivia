import { ScrollView, StyleSheet, View, type ViewProps } from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';
import { colors, spacing } from '@/theme';

type Props = ViewProps & {
  scroll?: boolean;
  /** Tab screens sit above the tab bar, so they skip the bottom inset. */
  edges?: Edge[];
};

export function Screen({ scroll = true, edges = ['top'], style, children, ...rest }: Props) {
  const content = <View style={[styles.content, style]} {...rest}>{children}</View>;
  return (
    <SafeAreaView edges={edges} style={styles.root}>
      {scroll ? (
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          {content}
        </ScrollView>
      ) : (
        content
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  scroll: { flexGrow: 1 },
  content: { flex: 1, padding: spacing.xl, gap: spacing.lg },
});
