import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Screen } from '@/components/Screen';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Sparkline } from '@/components/Sparkline';
import { SectionTitle } from '@/components/SectionTitle';
import { useTheme } from '@/theme/ThemeProvider';
import { useDemo } from '@/data/DemoProvider';
import { weeklyMoodLog, weeklyWellnessTrend } from '@wellness/core';

export default function InsightsScreen() {
  const { colors } = useTheme();
  const { scenario, mood, result } = useDemo();
  const trendLog = weeklyWellnessTrend(scenario, undefined, mood);
  const moodLog = weeklyMoodLog(mood);
  const trend = trendLog.map(point => point.score);
  const averageScore = Math.round(trend.reduce((total, value) => total + value, 0) / trend.length);
  const bestDay = trendLog.reduce((best, point) => point.score < best.score ? point : best, trendLog[0]);
  const reportTone = trend[6] <= trend[0] ? 'The week is moving toward steadier signals.' : 'A few signals deserve more context this week.';

  return (
    <Screen>
      <View style={styles.header}>
        <View>
          <Text style={[styles.kicker, { color: colors.muted }]}>INSIGHTS</Text>
          <Text style={[styles.title, { color: colors.text }]}>See the pattern, not just the numbers.</Text>
        </View>
        <ThemeToggle />
      </View>

      <View style={[styles.heroCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text style={[styles.small, { color: colors.muted }]}>7-DAY WELLNESS TREND</Text>
        <Text style={[styles.big, { color: colors.text }]}>{trend[6] <= trend[0] ? 'Improving' : trend[6] - trend[0] < 8 ? 'Steady' : 'Changing'}</Text>
        <Sparkline values={trend} height={116} />
        <View style={styles.days}>
          {trendLog.map(point => (
            <Text key={point.date} style={[styles.day, { color: colors.muted }]}>{point.day.slice(0, 1)}</Text>
          ))}
        </View>
      </View>

      <SectionTitle title="What moved" />
      {result.explanations.map((text, index) => (
        <View key={text} style={[styles.observation, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={[styles.number, { backgroundColor: index === 0 ? colors.primarySoft : colors.surfaceAlt }]}>
            <Text style={[styles.numberText, { color: colors.primary }]}>{String(index + 1).padStart(2, '0')}</Text>
          </View>
          <Text style={[styles.observationText, { color: colors.text }]}>{text}</Text>
        </View>
      ))}

      <SectionTitle title="Daily report" action="Last 7 days" />
      <View style={styles.reportList}>
        {trendLog.map((point, index) => (
          <View key={point.date} style={[styles.reportRow, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <View style={[styles.reportDay, { backgroundColor: colors.primarySoft }]}>
              <Text style={[styles.reportDayText, { color: colors.primary }]}>{point.day.slice(0, 3)}</Text>
              <Text style={[styles.reportDate, { color: colors.muted }]}>{new Date(point.date).getDate()}</Text>
            </View>
            <View style={styles.reportCopy}>
              <Text style={[styles.reportMood, { color: colors.text }]}>{moodLog[index].mood}</Text>
              <Text style={[styles.reportSensors, { color: colors.muted }]}>HR {point.reading.heartRate.toFixed(0)} · HRV {point.reading.hrv.toFixed(0)} · Sleep {point.reading.sleepHours.toFixed(1)}h</Text>
            </View>
            <View style={styles.reportScore}><Text style={[styles.reportScoreValue, { color: colors.text }]}>{point.score}</Text><Text style={[styles.reportScoreLabel, { color: colors.muted }]}>score</Text></View>
          </View>
        ))}
      </View>

      <View style={[styles.summary, { backgroundColor: colors.primarySoft }]}>
        <Text style={[styles.summaryLabel, { color: colors.primary }]}>WEEKLY SUMMARY</Text>
        <Text style={[styles.summaryTitle, { color: colors.text }]}>{reportTone}</Text>
        <Text style={[styles.summaryBody, { color: colors.muted }]}>Average pattern score {averageScore}. Your steadiest day was {bestDay.day}, with a score of {bestDay.score}. Mood and sensor trends are prompts for reflection, not a diagnosis.</Text>
      </View>

      <SectionTitle title="A useful reminder" />
      <View style={[styles.note, { backgroundColor: colors.primarySoft }]}>
        <Text style={[styles.noteTitle, { color: colors.text }]}>Context matters.</Text>
        <Text style={[styles.noteBody, { color: colors.muted }]}>Temporary events, travel, illness, caffeine, poor sleep and many other factors can change these signals. This view supports reflection; it does not diagnose a condition.</Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16, marginTop: 4 },
  kicker: { fontSize: 10, fontWeight: '800', letterSpacing: 1.2 },
  title: { maxWidth: 270, fontSize: 28, lineHeight: 32, fontWeight: '800', letterSpacing: -1, marginTop: 4 },
  heroCard: { marginTop: 24, padding: 20, borderWidth: 1, borderRadius: 28 },
  small: { fontSize: 10, fontWeight: '800', letterSpacing: 1.1 },
  big: { fontSize: 33, fontWeight: '800', letterSpacing: -1, marginTop: 6 },
  days: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 2 },
  day: { width: 22, textAlign: 'center', fontSize: 10, fontWeight: '700' },
  observation: { flexDirection: 'row', alignItems: 'center', gap: 13, padding: 14, borderRadius: 20, borderWidth: 1, marginBottom: 9 },
  number: { width: 40, height: 40, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  numberText: { fontSize: 11, fontWeight: '900' },
  observationText: { flex: 1, fontSize: 13, lineHeight: 19, fontWeight: '600' },
  reportList: { gap: 8 },
  reportRow: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 11, borderRadius: 18, borderWidth: 1 },
  reportDay: { width: 43, height: 43, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  reportDayText: { fontSize: 10, fontWeight: '900' },
  reportDate: { fontSize: 10, marginTop: 1 },
  reportCopy: { flex: 1 },
  reportMood: { fontSize: 13, fontWeight: '800', textTransform: 'capitalize' },
  reportSensors: { fontSize: 10, marginTop: 4 },
  reportScore: { alignItems: 'flex-end' },
  reportScoreValue: { fontSize: 19, fontWeight: '900' },
  reportScoreLabel: { fontSize: 9, marginTop: 1 },
  summary: { padding: 18, borderRadius: 24, marginTop: 22 },
  summaryLabel: { fontSize: 10, fontWeight: '900', letterSpacing: 1.1 },
  summaryTitle: { fontSize: 18, lineHeight: 23, fontWeight: '800', marginTop: 7 },
  summaryBody: { fontSize: 12, lineHeight: 18, marginTop: 7 },
  note: { padding: 18, borderRadius: 24 },
  noteTitle: { fontSize: 16, fontWeight: '800' },
  noteBody: { fontSize: 13, lineHeight: 19, marginTop: 7 },
});
