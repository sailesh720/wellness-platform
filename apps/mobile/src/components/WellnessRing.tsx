import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { RiskLevel } from '@wellness/core';
import { useTheme } from '@/theme/ThemeProvider';

const levelCopy: Record<RiskLevel, string> = {
  stable: 'Balanced',
  watch: 'Watch',
  elevated: 'Elevated',
  urgent: 'Needs review',
};

export function WellnessRing({ score, level, size = 208 }: { score: number; level: RiskLevel; size?: number }) {
  const { colors } = useTheme();
  const stroke = 12;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const progress = Math.max(0.08, Math.min(1, score / 100));
  const accent = level === 'stable' ? colors.mintStrong : level === 'watch' ? colors.amber : colors.roseStrong;

  return (
    <View style={[styles.wrap, { width: size + 28, height: size + 28, borderRadius: (size + 28) / 2, backgroundColor: colors.surface, borderColor: colors.border }]}>
      <Svg width={size} height={size} style={styles.svg}>
        <Circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={colors.surfaceAlt} strokeWidth={stroke} />
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={accent}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${c} ${c}`}
          strokeDashoffset={c * (1 - progress)}
          rotation="-90"
          origin={`${size / 2}, ${size / 2}`}
        />
      </Svg>
      <View style={styles.center}>
        <Text style={[styles.score, { color: colors.text }]}>{score}</Text>
        <Text style={[styles.level, { color: accent }]}>{levelCopy[level]}</Text>
        <Text style={[styles.caption, { color: colors.muted }]}>wellness pattern</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignSelf: 'center', alignItems: 'center', justifyContent: 'center', borderWidth: 1, shadowOpacity: 0.08, shadowRadius: 30, shadowOffset: { width: 0, height: 16 } },
  svg: { position: 'absolute' },
  center: { alignItems: 'center' },
  score: { fontSize: 46, lineHeight: 50, fontWeight: '800', letterSpacing: -2 },
  level: { marginTop: 4, fontSize: 15, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 1.3 },
  caption: { marginTop: 5, fontSize: 11, fontWeight: '600' },
});
