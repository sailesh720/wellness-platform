import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '@/theme/ThemeProvider';

export function ThemeToggle() {
  const { mode, colors, toggleTheme } = useTheme();
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={`Switch to ${mode === 'dark' ? 'light' : 'dark'} mode`} onPress={toggleTheme} style={[styles.button, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <View style={[styles.dot, { backgroundColor: mode === 'dark' ? colors.primary : colors.amber }]} />
      <Text style={[styles.text, { color: colors.text }]}>{mode === 'dark' ? 'Dark' : 'Light'}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 12, minWidth: 78, height: 44, justifyContent: 'center', borderRadius: 22, borderWidth: 1 },
  dot: { width: 9, height: 9, borderRadius: 5 },
  text: { fontSize: 12, fontWeight: '700' },
});
