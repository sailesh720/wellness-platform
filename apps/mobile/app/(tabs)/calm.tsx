import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import { Screen } from '@/components/Screen';
import { ThemeToggle } from '@/components/ThemeToggle';
import { SectionTitle } from '@/components/SectionTitle';
import { useTheme } from '@/theme/ThemeProvider';

const phases = [
  { label: 'Inhale', seconds: 4, scale: 1.28 },
  { label: 'Hold', seconds: 4, scale: 1.28 },
  { label: 'Exhale', seconds: 6, scale: 0.82 },
];
type Pose = { name: string; duration: string; cue: string; steps: string[] };
type YogaSession = { id: string; title: string; level: string; duration: string; description: string; accent: 'mint' | 'peach' | 'primary'; poses: Pose[] };

const sessions: YogaSession[] = [
  {
    id: 'morning-flow', title: 'Morning mobility', level: 'Gentle', duration: '8 min', description: 'Wake up the spine, hips and shoulders with a calm full-body flow.', accent: 'mint', poses: [
      { name: 'Mountain pose', duration: '45 sec', cue: 'Stand tall and find an even, steady breath.', steps: ['Place feet hip-width apart.', 'Soften the knees and lengthen through the crown of your head.', 'Let the shoulders relax away from the ears.'] },
      { name: 'Cat-cow', duration: '60 sec', cue: 'Move slowly with each inhale and exhale.', steps: ['Come to hands and knees with wrists below shoulders.', 'Inhale, broaden the chest and gently lift the tailbone.', 'Exhale, round the spine and draw the chin toward the chest.'] },
      { name: 'Low lunge', duration: '60 sec each side', cue: 'Open the front of the hip without forcing the stretch.', steps: ['Step one foot between your hands.', 'Keep the front knee stacked above the ankle.', 'Lower the back knee and lift the chest.'] },
    ],
  },
  {
    id: 'stress-release', title: 'Stress release', level: 'Beginner', duration: '10 min', description: 'A grounding sequence for busy days, tight shoulders and a restless mind.', accent: 'peach', poses: [
      { name: 'Child\'s pose', duration: '60 sec', cue: 'Let the floor support you and lengthen your exhale.', steps: ['Bring big toes together and knees comfortably apart.', 'Send the hips toward the heels.', 'Rest the forehead on the mat or a cushion.'] },
      { name: 'Thread the needle', duration: '45 sec each side', cue: 'Release the upper back without collapsing the neck.', steps: ['Start on hands and knees.', 'Slide one arm underneath the other.', 'Rest the shoulder gently and breathe into the back ribs.'] },
      { name: 'Legs up the wall', duration: '2 min', cue: 'Stay still and notice the breath becoming quieter.', steps: ['Sit beside a wall and roll onto your back.', 'Extend the legs up the wall.', 'Rest your arms by your sides and soften the jaw.'] },
    ],
  },
  {
    id: 'sleep-wind-down', title: 'Sleep wind-down', level: 'Restorative', duration: '7 min', description: 'Slow floor poses to help the body transition toward rest.', accent: 'primary', poses: [
      { name: 'Seated fold', duration: '60 sec', cue: 'Keep the fold easy and let the neck relax.', steps: ['Sit with legs extended or softly bent.', 'Inhale to lengthen the spine.', 'Exhale and hinge forward from the hips.'] },
      { name: 'Reclined butterfly', duration: '90 sec', cue: 'Allow the front of the body to soften.', steps: ['Lie on your back and bring the soles of the feet together.', 'Let the knees open with support underneath if needed.', 'Rest your hands on your belly.'] },
      { name: 'Savasana', duration: '2 min', cue: 'No need to do anything. Simply rest.', steps: ['Lie comfortably on your back.', 'Let the feet fall open and arms rest by your sides.', 'Breathe naturally and remain still.'] },
    ],
  },
];

export default function CalmScreen() {
  const { colors } = useTheme();
  const scale = useRef(new Animated.Value(0.82)).current;
  const [activeSession, setActiveSession] = useState<YogaSession | null>(null);
  const [poseIndex, setPoseIndex] = useState(0);
  const [running, setRunning] = useState(false);
  const [breathing, setBreathing] = useState(false);
  const [phaseIndex, setPhaseIndex] = useState(0);
  const phase = phases[phaseIndex];
  const pose = activeSession?.poses[poseIndex];

  useEffect(() => {
    if (!breathing) return;
    Haptics.selectionAsync().catch(() => undefined);
    const animation = Animated.timing(scale, { toValue: phase.scale, duration: phase.seconds * 1000, useNativeDriver: true });
    animation.start(({ finished }) => { if (finished) setPhaseIndex(value => (value + 1) % phases.length); });
    return () => animation.stop();
  }, [breathing, phaseIndex, phase.scale, phase.seconds, scale]);

  const breathingMessage = useMemo(() => breathing ? `${phase.label} · ${phase.seconds}s` : 'Ready when you are', [breathing, phase]);
  const startSession = (session: YogaSession) => { setActiveSession(session); setPoseIndex(0); setRunning(false); };
  const nextPose = () => { if (!activeSession) return; if (poseIndex === activeSession.poses.length - 1) setRunning(false); else setPoseIndex(value => value + 1); };

  return (
    <Screen scroll={false} contentStyle={styles.screen}>
      <View style={styles.header}>
        <View><Text style={[styles.kicker, { color: colors.muted }]}>YOGA & CALM</Text><Text style={[styles.title, { color: colors.text }]}>Move gently. Feel more present.</Text></View>
        <ThemeToggle />
      </View>

      {activeSession && pose ? (
        <View style={[styles.practice, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={styles.practiceTop}><View><Text style={[styles.kicker, { color: colors.primary }]}>SESSION {poseIndex + 1} OF {activeSession.poses.length}</Text><Text style={[styles.practiceTitle, { color: colors.text }]}>{activeSession.title}</Text></View><Pressable onPress={() => setActiveSession(null)}><Text style={[styles.close, { color: colors.muted }]}>Close</Text></Pressable></View>
          <View style={[styles.poseBadge, { backgroundColor: colors.primarySoft }]}><Text style={[styles.poseBadgeText, { color: colors.primary }]}>POSE {String(poseIndex + 1).padStart(2, '0')}</Text></View>
          <Text style={[styles.poseName, { color: colors.text }]}>{pose.name}</Text>
          <Text style={[styles.poseDuration, { color: colors.primary }]}>{pose.duration}</Text>
          <Text style={[styles.poseCue, { color: colors.muted }]}>{pose.cue}</Text>
          <View style={styles.steps}>{pose.steps.map((step, index) => <View key={step} style={styles.step}><Text style={[styles.stepNumber, { color: colors.primary }]}>{index + 1}</Text><Text style={[styles.stepText, { color: colors.text }]}>{step}</Text></View>)}</View>
          <Pressable onPress={() => { Haptics.selectionAsync().catch(() => undefined); if (running) nextPose(); else setRunning(true); }} style={[styles.primary, { backgroundColor: colors.primary }]}><Text style={styles.primaryText}>{poseIndex === activeSession.poses.length - 1 ? 'Finish session' : running ? 'Next pose' : 'Begin pose'}</Text></Pressable>
          {running ? <Text style={[styles.practiceHint, { color: colors.muted }]}>Move slowly and stop if anything feels painful.</Text> : null}
        </View>
      ) : (
        <>
          <SectionTitle title="Ready-made sessions" action="Pose guidance included" />
          <View style={styles.sessionList}>{sessions.map(session => <View key={session.id} style={[styles.session, { backgroundColor: colors.surface, borderColor: colors.border }]}><View style={[styles.sessionAccent, { backgroundColor: session.accent === 'mint' ? colors.mint : session.accent === 'peach' ? colors.peach : colors.primarySoft }]} /><Text style={[styles.sessionMeta, { color: colors.muted }]}>{session.level.toUpperCase()} · {session.duration}</Text><Text style={[styles.sessionTitle, { color: colors.text }]}>{session.title}</Text><Text style={[styles.sessionBody, { color: colors.muted }]}>{session.description}</Text><Pressable onPress={() => startSession(session)} style={[styles.sessionButton, { borderColor: colors.primary }]}><Text style={[styles.sessionButtonText, { color: colors.primary }]}>Start session</Text></Pressable></View>)}</View>
          <SectionTitle title="Breathing reset" />
          <View style={[styles.breathingCard, { backgroundColor: colors.surface, borderColor: colors.border }]}><View style={[styles.breathingOrb, { backgroundColor: colors.primarySoft }]}><Animated.View style={[styles.breathingCore, { backgroundColor: colors.primary, transform: [{ scale }] }]} /></View><Text style={[styles.phase, { color: colors.text }]}>{breathingMessage}</Text><Text style={[styles.body, { color: colors.muted }]}>Follow the movement and return to normal breathing whenever you want.</Text><Pressable onPress={() => { setBreathing(value => !value); if (!breathing) setPhaseIndex(0); }} style={[styles.primary, { backgroundColor: colors.primary }]}><Text style={styles.primaryText}>{breathing ? 'Pause breathing' : 'Start breathing reset'}</Text></Pressable></View>
        </>
      )}
      <Text style={[styles.disclaimer, { color: colors.muted }]}>Yoga is for general movement and relaxation. Work within your comfort level and seek professional advice for pain or injury.</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  screen: { paddingBottom: 105 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16 },
  kicker: { fontSize: 10, fontWeight: '800', letterSpacing: 1.2 },
  title: { maxWidth: 250, fontSize: 30, lineHeight: 34, fontWeight: '800', letterSpacing: -1.1, marginTop: 4 },
  sessionList: { gap: 10 },
  session: { padding: 18, borderRadius: 24, borderWidth: 1, overflow: 'hidden' },
  sessionAccent: { position: 'absolute', width: 90, height: 90, borderRadius: 45, right: -26, top: -28, opacity: 0.75 },
  sessionMeta: { fontSize: 10, fontWeight: '900', letterSpacing: 1 },
  sessionTitle: { fontSize: 20, fontWeight: '800', marginTop: 8 },
  sessionBody: { fontSize: 13, lineHeight: 19, marginTop: 6, maxWidth: 290 },
  sessionButton: { height: 42, borderRadius: 21, borderWidth: 1, alignItems: 'center', justifyContent: 'center', marginTop: 15 },
  sessionButtonText: { fontSize: 12, fontWeight: '900' },
  practice: { marginTop: 22, padding: 18, borderRadius: 26, borderWidth: 1 },
  practiceTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  practiceTitle: { fontSize: 20, fontWeight: '800', marginTop: 6 },
  close: { fontSize: 12, fontWeight: '800', padding: 4 },
  poseBadge: { alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 7, borderRadius: 10, marginTop: 23 },
  poseBadgeText: { fontSize: 10, fontWeight: '900', letterSpacing: 1 },
  poseName: { fontSize: 30, lineHeight: 34, fontWeight: '800', letterSpacing: -1, marginTop: 12 },
  poseDuration: { fontSize: 12, fontWeight: '900', marginTop: 6 },
  poseCue: { fontSize: 13, lineHeight: 19, marginTop: 10 },
  steps: { gap: 10, marginTop: 18, marginBottom: 18 },
  step: { flexDirection: 'row', gap: 10, alignItems: 'flex-start' },
  stepNumber: { width: 22, height: 22, borderRadius: 8, backgroundColor: '#00000010', textAlign: 'center', paddingTop: 3, fontSize: 11, fontWeight: '900' },
  stepText: { flex: 1, fontSize: 13, lineHeight: 19 },
  practiceHint: { textAlign: 'center', fontSize: 10, marginTop: 10 },
  breathingCard: { padding: 18, borderRadius: 26, borderWidth: 1, alignItems: 'center' },
  breathingOrb: { width: 130, height: 130, borderRadius: 65, alignItems: 'center', justifyContent: 'center' },
  breathingCore: { width: 76, height: 76, borderRadius: 38 },
  phase: { fontSize: 20, fontWeight: '800', marginTop: 17 },
  body: { fontSize: 13, lineHeight: 19, textAlign: 'center', marginTop: 7, marginBottom: 16 },
  primary: { width: '100%', height: 50, borderRadius: 25, alignItems: 'center', justifyContent: 'center' },
  primaryText: { color: '#FFFFFF', fontSize: 13, fontWeight: '900' },
  disclaimer: { fontSize: 10, lineHeight: 15, textAlign: 'center', paddingHorizontal: 12, marginTop: 18, marginBottom: 15 },
});
