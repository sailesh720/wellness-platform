import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Mood } from '@wellness/core';
import { useTheme } from '@/theme/ThemeProvider';

const moods: { value: Mood; emoji: string; label: string }[] = [
  { value: 'energised', emoji: '😄', label: 'Good' },
  { value: 'calm', emoji: '🙂', label: 'Calm' },
  { value: 'neutral', emoji: '😐', label: 'Neutral' },
  { value: 'stressed', emoji: '😟', label: 'Stress' },
  { value: 'low', emoji: '😔', label: 'Low' },
];

export function MoodPicker({ value, onChange }: { value: Mood; onChange: (mood: Mood) => void }) {
  const { colors } = useTheme();
  return (
    <View style={styles.row}>
      {moods.map(mood => {
        const active = mood.value === value;
        return (
          <Pressable
            key={mood.value}
            onPress={() => onChange(mood.value)}
            style={[
              styles.item,
              { backgroundColor: active ? colors.primarySoft : colors.surface, borderColor: active ? colors.primary : colors.border },
            ]}
          >
            <Text style={styles.emoji}>{mood.emoji}</Text>
            <Text style={[styles.label, { color: active ? colors.primary : colors.muted }]}>{mood.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 8, justifyContent: 'space-between' },
  item: { flex: 1, alignItems: 'center', borderWidth: 1, borderRadius: 17, paddingVertical: 10, minWidth: 0 },
  emoji: { fontSize: 22 },
  label: { marginTop: 4, fontSize: 9, fontWeight: '800' },
});
