import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '@/theme/ThemeProvider';

export function InfoCard({ eyebrow, title, body, accent = 'primary' }: { eyebrow: string; title: string; body: string; accent?: 'primary' | 'mint' | 'peach' }) {
  const { colors } = useTheme();
  const tint = accent === 'mint' ? colors.mint : accent === 'peach' ? colors.peach : colors.primarySoft;
  return (
    <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <View style={[styles.marker, { backgroundColor: tint }]} />
      <Text style={[styles.eyebrow, { color: colors.muted }]}>{eyebrow}</Text>
      <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
      <Text style={[styles.body, { color: colors.muted }]}>{body}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 18, borderRadius: 24, borderWidth: 1, overflow: 'hidden' },
  marker: { position: 'absolute', width: 80, height: 80, borderRadius: 40, right: -25, top: -25, opacity: 0.65 },
  eyebrow: { fontSize: 10, textTransform: 'uppercase', letterSpacing: 1.1, fontWeight: '800' },
  title: { fontSize: 18, lineHeight: 23, fontWeight: '800', marginTop: 8, maxWidth: '86%' },
  body: { fontSize: 13, lineHeight: 19, marginTop: 7, maxWidth: '92%' },
});
