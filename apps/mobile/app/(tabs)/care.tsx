import React, { useEffect, useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Screen } from '@/components/Screen';
import { ThemeToggle } from '@/components/ThemeToggle';
import { SectionTitle } from '@/components/SectionTitle';
import { useTheme } from '@/theme/ThemeProvider';
import { joinDemoConsultation } from '@/lib/video';
import { getDemoState, hasSharedDemoApi, postDemoAction } from '@/lib/demoApi';

const slots = ['10:30', '12:00', '16:30'];

export default function CareScreen() {
  const { colors } = useTheme();
  const [videoRoomId, setVideoRoomId] = useState('mindsync-priya-shah-demo');

  useEffect(() => {
    if (!hasSharedDemoApi()) return;
    getDemoState()
      .then(state => {
        const appointment = state?.appointments
          ?.filter((item: { patientId: string; status: string }) => item.patientId === 'priya-shah' && !['completed', 'cancelled'].includes(item.status))
          .sort((a: { startsAt: string }, b: { startsAt: string }) => Date.parse(b.startsAt) - Date.parse(a.startsAt))[0];
        if (appointment?.videoRoomId) setVideoRoomId(appointment.videoRoomId);
      })
      .catch(() => undefined);
  }, []);

  const book = async (slot: string) => {
    const now = new Date();
    const [h, m] = slot.split(':').map(Number);
    const startsAt = new Date(now.getFullYear(), now.getMonth(), now.getDate(), h, m).toISOString();
    if (!hasSharedDemoApi()) {
      Alert.alert('Demo booking', `Booked ${slot} locally. Connect the shared demo API to show it in the doctor portal.`);
      return;
    }
    try {
      const state = await postDemoAction('bookAppointment', { startsAt, reason: 'Wellness consultation' });
      const appointment = state?.appointments
        ?.filter((item: { patientId: string; status: string }) => item.patientId === 'priya-shah' && !['completed', 'cancelled'].includes(item.status))
        .sort((a: { startsAt: string }, b: { startsAt: string }) => Date.parse(b.startsAt) - Date.parse(a.startsAt))[0];
      if (appointment?.videoRoomId) setVideoRoomId(appointment.videoRoomId);
      Alert.alert('Appointment booked', `${slot} with Dr. Rahul Mehta. It will now appear in the doctor portal.`);
    } catch {
      Alert.alert('Could not book', 'Check the shared demo API connection and try again.');
    }
  };
  return (
    <Screen>
      <View style={styles.header}>
        <View>
          <Text style={[styles.kicker, { color: colors.muted }]}>CARE</Text>
          <Text style={[styles.title, { color: colors.text }]}>Support when you want it.</Text>
        </View>
        <ThemeToggle />
      </View>

      <View style={[styles.next, { backgroundColor: colors.primarySoft, borderColor: colors.primary }]}>
        <Text style={[styles.nextLabel, { color: colors.primary }]}>NEXT CONSULTATION</Text>
        <Text style={[styles.nextTitle, { color: colors.text }]}>Today · 4:30 PM</Text>
        <Text style={[styles.nextSub, { color: colors.muted }]}>Dr. Rahul Mehta · Video consultation</Text>
        <Pressable onPress={() => joinDemoConsultation(videoRoomId, 'Ayesha Chanani')} style={[styles.join, { backgroundColor: colors.primary }]}>
          <Text style={styles.joinText}>Join video consultation</Text>
        </Pressable>
      </View>

      <SectionTitle title="Available today" />
      <View style={[styles.doctorCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <View style={styles.doctorRow}>
          <View style={[styles.avatar, { backgroundColor: colors.mint }]}><Text style={{ fontWeight: '900', color: colors.mintStrong }}>RM</Text></View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.docName, { color: colors.text }]}>Dr. Rahul Mehta</Text>
            <Text style={[styles.docMeta, { color: colors.muted }]}>Mental wellness consultant · Demo profile</Text>
          </View>
        </View>
        <View style={styles.slots}>
          {slots.map(slot => (
            <Pressable key={slot} onPress={() => book(slot)} style={[styles.slot, { borderColor: colors.border, backgroundColor: colors.surfaceAlt }]}>
              <Text style={[styles.slotText, { color: colors.text }]}>{slot}</Text>
            </Pressable>
          ))}
        </View>
      </View>

      <SectionTitle title="Need immediate support?" />
      <View style={[styles.support, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text style={[styles.supportTitle, { color: colors.text }]}>Open your support options</Text>
        <Text style={[styles.supportBody, { color: colors.muted }]}>Contact a trusted person, your doctor, or local emergency services. Urgent safety decisions should never rely on wearable data alone.</Text>
        <Pressable onPress={() => router.push('/support')} style={[styles.outline, { borderColor: colors.roseStrong }]}>
          <Text style={[styles.outlineText, { color: colors.roseStrong }]}>View support options</Text>
        </Pressable>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16 },
  kicker: { fontSize: 10, fontWeight: '800', letterSpacing: 1.2 },
  title: { maxWidth: 260, fontSize: 30, lineHeight: 34, fontWeight: '800', letterSpacing: -1, marginTop: 4 },
  next: { marginTop: 25, borderWidth: 1, borderRadius: 28, padding: 20 },
  nextLabel: { fontSize: 10, fontWeight: '900', letterSpacing: 1.1 },
  nextTitle: { fontSize: 27, fontWeight: '800', letterSpacing: -0.8, marginTop: 10 },
  nextSub: { fontSize: 12, marginTop: 6 },
  join: { height: 50, borderRadius: 25, alignItems: 'center', justifyContent: 'center', marginTop: 20 },
  joinText: { color: '#FFFFFF', fontSize: 13, fontWeight: '900' },
  doctorCard: { borderWidth: 1, borderRadius: 25, padding: 16 },
  doctorRow: { flexDirection: 'row', gap: 12, alignItems: 'center' },
  avatar: { width: 48, height: 48, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
  docName: { fontSize: 15, fontWeight: '800' },
  docMeta: { fontSize: 11, marginTop: 4 },
  slots: { flexDirection: 'row', gap: 8, marginTop: 18 },
  slot: { flex: 1, height: 40, borderRadius: 15, alignItems: 'center', justifyContent: 'center', borderWidth: 1 },
  slotText: { fontSize: 11, fontWeight: '800' },
  support: { padding: 18, borderRadius: 24, borderWidth: 1 },
  supportTitle: { fontSize: 17, fontWeight: '800' },
  supportBody: { fontSize: 12, lineHeight: 18, marginTop: 7 },
  outline: { height: 46, borderRadius: 23, borderWidth: 1, alignItems: 'center', justifyContent: 'center', marginTop: 16 },
  outlineText: { fontSize: 12, fontWeight: '900' },
});
