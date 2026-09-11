import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { DemoScenario } from '@wellness/core';
import { Screen } from '@/components/Screen';
import { ThemeToggle } from '@/components/ThemeToggle';
import { SectionTitle } from '@/components/SectionTitle';
import { useTheme } from '@/theme/ThemeProvider';
import { useDemo } from '@/data/DemoProvider';

const scenarios: { value: DemoScenario; label: string; note: string }[] = [
  { value: 'balanced', label: 'Balanced', note: 'Signals near baseline' },
  { value: 'work-stress', label: 'Work stress', note: 'Higher load + lower HRV' },
  { value: 'poor-sleep', label: 'Poor sleep', note: 'Short sleep + lower recovery' },
  { value: 'sustained-decline', label: 'Sustained decline', note: 'Multi-signal change' },
  { value: 'recovery', label: 'Recovery', note: 'Signals returning toward baseline' },
];

export default function ProfileScreen() {
  const { colors, mode } = useTheme();
  const { scenario, setScenario, connected, syncing } = useDemo();
  return (
    <Screen>
      <View style={styles.header}>
        <View>
          <Text style={[styles.kicker, { color: colors.muted }]}>PROFILE & DEMO</Text>
          <Text style={[styles.title, { color: colors.text }]}>Your data, your control.</Text>
        </View>
        <ThemeToggle />
      </View>

      <View style={[styles.identity, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <View style={[styles.avatar, { backgroundColor: colors.primarySoft }]}><Text style={[styles.initials, { color: colors.primary }]}>PS</Text></View>
        <View>
          <Text style={[styles.name, { color: colors.text }]}>Priya Shah</Text>
          <Text style={[styles.meta, { color: colors.muted }]}>Personal band user · Demo account</Text>
        </View>
      </View>

      <SectionTitle title="Appearance" />
      <View style={[styles.setting, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <View>
          <Text style={[styles.settingTitle, { color: colors.text }]}>Theme</Text>
          <Text style={[styles.settingMeta, { color: colors.muted }]}>Currently using {mode} mode</Text>
        </View>
        <ThemeToggle />
      </View>

      <SectionTitle title="Band simulator" action={connected ? 'LIVE · doctor linked' : syncing ? 'Syncing…' : 'Local demo'} />
      <Text style={[styles.intro, { color: colors.muted }]}>Swap the virtual band state and watch the whole app recalculate the wellness pattern instantly.</Text>
      <View style={styles.scenarioList}>
        {scenarios.map(item => {
          const active = item.value === scenario;
          return (
            <Pressable
              key={item.value}
              onPress={() => setScenario(item.value)}
              style={[
                styles.scenario,
                {
                  backgroundColor: active ? colors.primarySoft : colors.surface,
                  borderColor: active ? colors.primary : colors.border,
                },
              ]}
            >
              <View style={[styles.radio, { borderColor: active ? colors.primary : colors.border }]}>
                {active ? <View style={[styles.radioInner, { backgroundColor: colors.primary }]} /> : null}
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.scenarioTitle, { color: colors.text }]}>{item.label}</Text>
                <Text style={[styles.scenarioNote, { color: colors.muted }]}>{item.note}</Text>
              </View>
            </Pressable>
          );
        })}
      </View>

      <SectionTitle title="Sharing permissions" />
      {[
        ['Health trends', 'Shared with Dr. Mehta', true],
        ['Mood history', 'Shared with Dr. Mehta', true],
        ['Journal entries', 'Private', false],
        ['Urgent alerts', 'Doctor + trusted contact', true],
      ].map(([label, subtitle, enabled]) => (
        <View key={String(label)} style={[styles.permission, { borderBottomColor: colors.border }]}>
          <View style={{ flex: 1 }}>
            <Text style={[styles.permissionTitle, { color: colors.text }]}>{String(label)}</Text>
            <Text style={[styles.permissionMeta, { color: colors.muted }]}>{String(subtitle)}</Text>
          </View>
          <View style={[styles.toggle, { backgroundColor: enabled ? colors.primary : colors.surfaceAlt }]}>
            <View style={[styles.toggleKnob, { backgroundColor: '#FFFFFF', transform: [{ translateX: enabled ? 18 : 2 }] }]} />
          </View>
        </View>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16 },
  kicker: { fontSize: 10, fontWeight: '800', letterSpacing: 1.2 },
  title: { maxWidth: 260, fontSize: 30, lineHeight: 34, fontWeight: '800', letterSpacing: -1, marginTop: 4 },
  identity: { marginTop: 24, borderWidth: 1, borderRadius: 24, padding: 16, flexDirection: 'row', alignItems: 'center', gap: 13 },
  avatar: { width: 52, height: 52, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  initials: { fontWeight: '900' },
  name: { fontSize: 16, fontWeight: '800' },
  meta: { fontSize: 11, marginTop: 4 },
  setting: { borderWidth: 1, borderRadius: 22, padding: 15, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  settingTitle: { fontSize: 14, fontWeight: '800' },
  settingMeta: { fontSize: 11, marginTop: 4 },
  intro: { marginTop: -5, marginBottom: 12, fontSize: 12, lineHeight: 18 },
  scenarioList: { gap: 9 },
  scenario: { flexDirection: 'row', alignItems: 'center', gap: 12, borderWidth: 1, borderRadius: 20, padding: 14 },
  radio: { width: 22, height: 22, borderRadius: 11, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center' },
  radioInner: { width: 11, height: 11, borderRadius: 6 },
  scenarioTitle: { fontSize: 13, fontWeight: '800' },
  scenarioNote: { fontSize: 10, marginTop: 3 },
  permission: { flexDirection: 'row', alignItems: 'center', paddingVertical: 13, borderBottomWidth: 1 },
  permissionTitle: { fontSize: 13, fontWeight: '800' },
  permissionMeta: { fontSize: 10, marginTop: 3 },
  toggle: { width: 44, height: 26, borderRadius: 13, padding: 2, justifyContent: 'center' },
  toggleKnob: { width: 22, height: 22, borderRadius: 11 },
});
