import React from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Screen } from '@/components/Screen';
import { ThemeToggle } from '@/components/ThemeToggle';
import { useTheme } from '@/theme/ThemeProvider';

export default function SupportScreen() {
  const { colors } = useTheme();
  return (
    <Screen>
      <View style={styles.top}>
        <Pressable onPress={() => router.back()}><Text style={[styles.back, { color: colors.primary }]}>← Back</Text></Pressable>
        <ThemeToggle />
      </View>
      <Text style={[styles.kicker, { color: colors.muted }]}>SUPPORT OPTIONS</Text>
      <Text style={[styles.title, { color: colors.text }]}>Choose the kind of support you need.</Text>
      <Text style={[styles.lead, { color: colors.muted }]}>Wearable signals should never make an emergency decision on their own. The person stays in control of who is contacted.</Text>

      <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text style={[styles.cardLabel, { color: colors.muted }]}>TRUSTED CONTACT</Text>
        <Text style={[styles.cardTitle, { color: colors.text }]}>Rohan Shah · Brother</Text>
        <Text style={[styles.cardBody, { color: colors.muted }]}>Demo trusted contact. In production, the patient selects contacts and alert permissions.</Text>
        <Pressable onPress={() => Alert.alert('Demo alert', 'A trusted-contact call or notification would be initiated here after user confirmation.')} style={[styles.primary, { backgroundColor: colors.primary }]}>
          <Text style={styles.primaryText}>Simulate trusted-contact alert</Text>
        </Pressable>
      </View>

      <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text style={[styles.cardLabel, { color: colors.muted }]}>CARE PROVIDER</Text>
        <Text style={[styles.cardTitle, { color: colors.text }]}>Dr. Rahul Mehta</Text>
        <Text style={[styles.cardBody, { color: colors.muted }]}>For non-emergency follow-up, book or join a consultation from the Care tab.</Text>
      </View>

      <View style={[styles.emergency, { backgroundColor: colors.rose, borderColor: colors.roseStrong }]}>
        <Text style={[styles.cardLabel, { color: colors.roseStrong }]}>IMMEDIATE DANGER</Text>
        <Text style={[styles.cardTitle, { color: colors.text }]}>Use local emergency services.</Text>
        <Text style={[styles.cardBody, { color: colors.muted }]}>The demo does not auto-call or auto-message family based only on a wearable score. Production emergency resources must be localized to the user's country.</Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 },
  back: { fontSize: 12, fontWeight: '800' },
  kicker: { fontSize: 10, fontWeight: '800', letterSpacing: 1.2 },
  title: { fontSize: 32, lineHeight: 36, fontWeight: '800', letterSpacing: -1.2, marginTop: 5, maxWidth: 330 },
  lead: { fontSize: 13, lineHeight: 19, marginTop: 10, marginBottom: 24 },
  card: { borderWidth: 1, borderRadius: 24, padding: 18, marginBottom: 12 },
  emergency: { borderWidth: 1, borderRadius: 24, padding: 18, marginBottom: 12 },
  cardLabel: { fontSize: 9, fontWeight: '900', letterSpacing: 1.1 },
  cardTitle: { fontSize: 18, fontWeight: '800', marginTop: 7 },
  cardBody: { fontSize: 12, lineHeight: 18, marginTop: 7 },
  primary: { height: 46, borderRadius: 23, alignItems: 'center', justifyContent: 'center', marginTop: 15 },
  primaryText: { color: '#FFFFFF', fontSize: 12, fontWeight: '900' },
});
