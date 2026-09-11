import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, useWindowDimensions, View, ViewProps } from 'react-native';
import { useTheme } from '@/theme/ThemeProvider';

export function Screen({ children, scroll = true, contentStyle }: { children: React.ReactNode; scroll?: boolean; contentStyle?: ViewProps['style'] }) {
  const { colors } = useTheme();
  const { width } = useWindowDimensions();
  const horizontalPadding = width < 360 ? 16 : width >= 768 ? 28 : 20;
  const body = <View style={[styles.content, { paddingHorizontal: horizontalPadding }, contentStyle]}>{children}</View>;
  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      {scroll ? (
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
          {body}
        </ScrollView>
      ) : body}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: { flexGrow: 1 },
  content: { flexGrow: 1, paddingTop: 10, paddingBottom: 128 },
});
