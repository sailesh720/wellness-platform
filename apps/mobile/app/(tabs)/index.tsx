import React from 'react';
import { Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import { OrganicBackground } from '@/components/OrganicBackground';
import { Screen } from '@/components/Screen';
import { ThemeToggle } from '@/components/ThemeToggle';
import { WellnessRing } from '@/components/WellnessRing';
import { MetricCard } from '@/components/MetricCard';
import { SectionTitle } from '@/components/SectionTitle';
import { MoodPicker } from '@/components/MoodPicker';
import { InfoCard } from '@/components/InfoCard';
import { useTheme } from '@/theme/ThemeProvider';
import { useDemo } from '@/data/DemoProvider';
import { joinDemoConsultation } from '@/lib/video';

export default function TodayScreen() {
  const { colors } = useTheme();
  const { liveReading: reading, liveResult: result, mood, setMood, connected, syncing } = useDemo();
  const { width } = useWindowDimensions();

  return (
    <Screen>
      <OrganicBackground />
      <View style={styles.header}>
        <View style={styles.brandLockup}>
          <View style={[styles.brandMark, { backgroundColor: colors.primarySoft, borderColor: colors.primary }]}>
            <View style={[styles.brandMarkCore, { backgroundColor: colors.primary }]} />
          </View>
          <View>
            <Text style={[styles.kicker, { color: colors.muted }]}>THURSDAY · 11 SEP</Text>
            <Text style={[styles.hello, { color: colors.text }]}>Good morning.</Text>
          </View>
        </View>
        <ThemeToggle />
      </View>

      <View style={styles.liveLine}><View style={[styles.liveDot, { backgroundColor: connected ? colors.mintStrong : colors.roseStrong }]} /><Text style={[styles.liveText, { color: colors.muted }]}>{connected ? `Wearable data live${syncing ? ' · syncing' : ''}` : 'Using local wearable data'}</Text></View>
      <Text style={[styles.heroCopy, { color: colors.muted }]}>A calm view of your recent pattern — not a diagnosis.</Text>
      <View style={[styles.heroPanel, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <WellnessRing score={result.score} level={result.level} size={width < 360 ? 184 : width >= 768 ? 236 : 208} />
        <View style={styles.heroMeta}>
          <Text style={[styles.heroMetaLabel, { color: colors.muted }]}>TODAY&apos;S PATTERN</Text>
          <Text style={[styles.heroMetaTitle, { color: colors.text }]}>{result.level === 'stable' ? 'Signals are close to your baseline.' : 'A few signals moved away from baseline.'}</Text>
          <Text style={[styles.heroMetaBody, { color: colors.muted }]}>Use the score as a prompt for context, not a conclusion.</Text>
        </View>
      </View>

      <SectionTitle title="Core signals" action="Live now" />
      <View style={styles.metrics}>
        <MetricCard label="Heart" value={reading.heartRate} unit="bpm" detail="live" />
        <MetricCard label="HRV" value={reading.hrv} unit="ms" detail="recovery" />
        <MetricCard label="Sleep" value={reading.sleepHours.toFixed(1)} unit="h" detail="last night" />
      </View>
      <View style={styles.secondaryMetrics}>
        <MetricCard compact label="SpO2" value={reading.spo2} unit="%" detail="oxygen" />
        <MetricCard compact label="Skin" value={reading.skinTemperature.toFixed(1)} unit="°C" detail="temperature" />
        <MetricCard compact label="Steps" value={reading.activitySteps.toLocaleString()} detail="today" />
      </View>

      <SectionTitle title="How do you feel?" action="Daily check-in" />
      <MoodPicker
        value={mood}
        onChange={next => {
          setMood(next);
          Haptics.selectionAsync().catch(() => undefined);
        }}
      />

      <SectionTitle title="For you right now" />
      <InfoCard
        eyebrow="3 MIN · GUIDED"
        title="Slow down with a breathing reset"
        body="A gentle 4–4–6 rhythm. Follow the expanding orb and let your breathing settle naturally."
        accent="mint"
      />

      <SectionTitle title="Next consultation" />
      <View style={[styles.appointment, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <View style={[styles.avatar, { backgroundColor: colors.primarySoft }]}><Text style={{ color: colors.primary, fontWeight: '900' }}>RM</Text></View>
        <View style={styles.appointmentCopy}>
          <Text style={[styles.doc, { color: colors.text }]}>Dr. Rahul Mehta</Text>
          <Text style={[styles.meta, { color: colors.muted }]}>Today · 4:30 PM · Video consultation</Text>
        </View>
        <Pressable accessibilityRole="button" accessibilityLabel="Join video consultation" onPress={() => joinDemoConsultation()} style={[styles.join, { backgroundColor: colors.primary }]}>
          <Text style={styles.joinText}>Join</Text>
        </Pressable>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 4, gap: 12 },
  brandLockup: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 10 },
  brandMark: { width: 34, height: 34, borderRadius: 12, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  brandMarkCore: { width: 12, height: 12, borderRadius: 6 },
  kicker: { fontSize: 10, fontWeight: '800', letterSpacing: 1.2 },
  hello: { fontSize: 28, lineHeight: 34, fontWeight: '800', letterSpacing: -1.1, marginTop: 3 },
  heroCopy: { maxWidth: 290, fontSize: 13, lineHeight: 19, marginTop: 10, marginBottom: 22 },
  heroPanel: { borderWidth: 1, borderRadius: 28, padding: 16, alignItems: 'center' },
  heroMeta: { width: '100%', marginTop: 12, paddingTop: 14, borderTopWidth: 1, borderTopColor: 'rgba(127, 127, 127, 0.16)' },
  heroMetaLabel: { fontSize: 10, fontWeight: '900', letterSpacing: 1.1 },
  heroMetaTitle: { fontSize: 16, lineHeight: 21, fontWeight: '800', marginTop: 6 },
  heroMetaBody: { fontSize: 12, lineHeight: 17, marginTop: 5 },
  liveLine: { flexDirection: 'row', alignItems: 'center', gap: 7, marginTop: 18 },
  liveDot: { width: 8, height: 8, borderRadius: 4 },
  liveText: { fontSize: 11, fontWeight: '700' },
  metrics: { flexDirection: 'row', gap: 8, marginTop: 22 },
  secondaryMetrics: { flexDirection: 'row', gap: 8, marginTop: 8 },
  appointment: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 14, borderWidth: 1, borderRadius: 24 },
  appointmentCopy: { flex: 1, minWidth: 0 },
  avatar: { width: 44, height: 44, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  doc: { fontSize: 14, fontWeight: '800' },
  meta: { fontSize: 11, lineHeight: 16, marginTop: 4 },
  join: { minWidth: 58, height: 42, paddingHorizontal: 16, borderRadius: 21, justifyContent: 'center', alignItems: 'center' },
  joinText: { color: '#FFFFFF', fontSize: 12, fontWeight: '900' },
});
