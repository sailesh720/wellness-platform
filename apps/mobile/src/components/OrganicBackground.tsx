import React from 'react';
import { StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '@/theme/ThemeProvider';

export function OrganicBackground() {
  const { mode, colors } = useTheme();
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <LinearGradient
        colors={mode === 'dark' ? ['#161524', '#0E1110', '#132019'] : ['#EEEAFE', '#F7F6F1', '#EAF7F0']}
        start={{ x: 0.1, y: 0 }}
        end={{ x: 0.9, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      <View style={[styles.blobA, { backgroundColor: colors.primarySoft }]} />
      <View style={[styles.blobB, { backgroundColor: colors.mint }]} />
      <View style={[styles.grid, { borderColor: colors.border }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  blobA: { position: 'absolute', width: 220, height: 220, borderRadius: 110, right: -90, top: 70, opacity: 0.55 },
  blobB: { position: 'absolute', width: 170, height: 170, borderRadius: 85, left: -80, top: 360, opacity: 0.42 },
  grid: { position: 'absolute', left: 20, right: 20, top: 105, height: 1, opacity: 0.45 },
});
