import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '@/theme/ThemeProvider';

export function MetricCard({ label, value, unit, detail, compact = false }: { label: string; value: string | number; unit?: string; detail?: string; compact?: boolean }) {
  const { colors } = useTheme();
  return (
    <View style={[styles.card, compact && styles.compact, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <Text style={[styles.label, { color: colors.muted }]}>{label}</Text>
      <View style={styles.valueRow}>
        <Text style={[styles.value, compact && styles.compactValue, { color: colors.text }]}>{value}</Text>
        {unit ? <Text style={[styles.unit, { color: colors.muted }]}>{unit}</Text> : null}
      </View>
      {detail ? <Text style={[styles.detail, { color: colors.muted }]}>{detail}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, minWidth: 104, borderRadius: 20, padding: 14, borderWidth: 1 },
  compact: { minWidth: 0, padding: 12, borderRadius: 16 },
  label: { fontSize: 11, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.8 },
  valueRow: { flexDirection: 'row', alignItems: 'baseline', gap: 4, marginTop: 8 },
  value: { fontSize: 24, fontWeight: '800', letterSpacing: -0.8 },
  unit: { fontSize: 11, fontWeight: '700' },
  detail: { marginTop: 6, fontSize: 11, lineHeight: 15 },
  compactValue: { fontSize: 19, letterSpacing: -0.5 },
});
