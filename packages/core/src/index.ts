export type RiskLevel = 'stable' | 'watch' | 'elevated' | 'urgent';
export type Mood = 'energised' | 'calm' | 'neutral' | 'stressed' | 'low' | 'irritated' | 'anxious';
export type DemoScenario = 'balanced' | 'work-stress' | 'poor-sleep' | 'sustained-decline' | 'recovery';

export interface HealthBaseline {
  restingHeartRate: number;
  hrv: number;
  sleepHours: number;
  activitySteps: number;
}

export interface SensorReading {
  timestamp: string;
  heartRate: number;
  restingHeartRate: number;
  hrv: number;
  spo2: number;
  skinTemperature: number;
  sleepHours: number;
  activitySteps: number;
}

export interface WellnessFactors {
  hrv: number;
  restingHeartRate: number;
  sleep: number;
  activity: number;
  mood: number;
}

export interface WellnessResult {
  score: number;
  level: RiskLevel;
  factors: WellnessFactors;
  explanations: string[];
}

export interface PatientSummary {
  id: string;
  name: string;
  age: number;
  scenario: DemoScenario;
  mood: Mood;
  lastSync: string;
}

export interface DemoAppointment {
  id: string;
  patientId: string;
  doctorId: string;
  doctorName: string;
  startsAt: string;
  status: 'scheduled' | 'ready' | 'in_progress' | 'completed' | 'cancelled';
  reason?: string;
  videoRoomId: string;
}

export interface DemoNote {
  id: string;
  patientId: string;
  appointmentId: string;
  body: string;
  followUp?: string;
  createdAt: string;
}

export interface DemoAlert {
  id: string;
  patientId: string;
  level: RiskLevel;
  title: string;
  body: string;
  reviewed: boolean;
  createdAt: string;
}

export interface DemoState {
  selectedPatientId: string;
  patients: PatientSummary[];
  baselines: Record<string, HealthBaseline>;
  scenarios: Record<string, DemoScenario>;
  moods: Record<string, Mood>;
  appointments: DemoAppointment[];
  notes: DemoNote[];
  alerts: DemoAlert[];
  updatedAt: string;
}

const clamp = (value: number, min = 0, max = 100) => Math.min(max, Math.max(min, value));
const moodRisk: Record<Mood, number> = { energised: 5, calm: 8, neutral: 20, stressed: 58, low: 72, irritated: 55, anxious: 70 };

export const demoBaseline: HealthBaseline = { restingHeartRate: 68, hrv: 58, sleepHours: 7.4, activitySteps: 7600 };

export function riskLevel(score: number): RiskLevel {
  if (score >= 76) return 'urgent';
  if (score >= 51) return 'elevated';
  if (score >= 26) return 'watch';
  return 'stable';
}

export function calculateWellnessRisk(reading: SensorReading, baseline: HealthBaseline, mood: Mood = 'neutral'): WellnessResult {
  const hrvDropPct = ((baseline.hrv - reading.hrv) / baseline.hrv) * 100;
  const rhrRisePct = ((reading.restingHeartRate - baseline.restingHeartRate) / baseline.restingHeartRate) * 100;
  const sleepDropPct = ((baseline.sleepHours - reading.sleepHours) / baseline.sleepHours) * 100;
  const activityDropPct = ((baseline.activitySteps - reading.activitySteps) / baseline.activitySteps) * 100;
  const factors: WellnessFactors = {
    hrv: clamp(hrvDropPct * 2.2), restingHeartRate: clamp(rhrRisePct * 3), sleep: clamp(sleepDropPct * 2),
    activity: clamp(activityDropPct * 1.2), mood: moodRisk[mood],
  };
  const score = Math.round(factors.hrv * .22 + factors.restingHeartRate * .16 + factors.sleep * .22 + factors.activity * .12 + factors.mood * .28);
  const explanations: string[] = [];
  if (hrvDropPct > 12) explanations.push(`HRV is ${Math.round(hrvDropPct)}% below the personal baseline.`);
  if (rhrRisePct > 8) explanations.push(`Resting heart rate is ${Math.round(rhrRisePct)}% above the personal baseline.`);
  if (sleepDropPct > 15) explanations.push(`Sleep is ${Math.round(sleepDropPct)}% below the usual duration.`);
  if (activityDropPct > 25) explanations.push(`Activity is ${Math.round(activityDropPct)}% below the usual level.`);
  if (['stressed','low','anxious'].includes(mood)) explanations.push(`The latest self check-in was “${mood}”.`);
  if (!explanations.length) explanations.push('Recent signals are close to the personal baseline.');
  return { score, level: riskLevel(score), factors, explanations };
}

export function scenarioReading(scenario: DemoScenario, offset = 0): SensorReading {
  const timestamp = new Date(Date.now() + offset * 1000).toISOString();
  const jitter = (n: number) => Math.round((Math.sin(offset / 7) * n) * 10) / 10;
  switch (scenario) {
    case 'work-stress': return { timestamp, heartRate: 96 + jitter(2), restingHeartRate: 78, hrv: 43 + jitter(1), spo2: 98, skinTemperature: 36.8, sleepHours: 6, activitySteps: 5400 };
    case 'poor-sleep': return { timestamp, heartRate: 86 + jitter(2), restingHeartRate: 75, hrv: 47 + jitter(1), spo2: 98, skinTemperature: 36.7, sleepHours: 4.1, activitySteps: 4900 };
    case 'sustained-decline': return { timestamp, heartRate: 102 + jitter(2), restingHeartRate: 86, hrv: 31 + jitter(1), spo2: 97, skinTemperature: 36.9, sleepHours: 3.9, activitySteps: 2800 };
    case 'recovery': return { timestamp, heartRate: 78 + jitter(2), restingHeartRate: 71, hrv: 53 + jitter(1), spo2: 99, skinTemperature: 36.6, sleepHours: 7, activitySteps: 6800 };
    default: return { timestamp, heartRate: 74 + jitter(2), restingHeartRate: 69, hrv: 56 + jitter(1), spo2: 99, skinTemperature: 36.6, sleepHours: 7.2, activitySteps: 7100 };
  }
}

export interface WellnessTrendPoint {
  day: string;
  date: string;
  score: number;
  reading: SensorReading;
}

export interface WeeklyMoodPoint {
  day: string;
  date: string;
  mood: Mood;
}

export function weeklyWellnessTrend(scenario: DemoScenario, baseline: HealthBaseline = demoBaseline, mood: Mood = 'neutral', now = new Date()): WellnessTrendPoint[] {
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(now);
    date.setDate(now.getDate() - (6 - index));
    const reading = scenarioReading(scenario, index * 7);
    const result = calculateWellnessRisk(reading, baseline, mood);
    return { day: date.toLocaleDateString('en-US', { weekday: 'short' }), date: date.toISOString(), score: result.score, reading };
  });
}

export function weeklyMoodLog(mood: Mood, now = new Date()): WeeklyMoodPoint[] {
  const moodCycle: Record<Mood, Mood[]> = {
    energised: ['calm', 'energised', 'calm', 'energised', 'calm', 'calm', 'energised'],
    calm: ['calm', 'calm', 'neutral', 'calm', 'calm', 'energised', 'calm'],
    neutral: ['neutral', 'calm', 'neutral', 'stressed', 'neutral', 'calm', 'neutral'],
    stressed: ['stressed', 'stressed', 'neutral', 'stressed', 'anxious', 'neutral', 'stressed'],
    low: ['low', 'low', 'neutral', 'low', 'stressed', 'neutral', 'low'],
    irritated: ['irritated', 'neutral', 'irritated', 'stressed', 'neutral', 'irritated', 'neutral'],
    anxious: ['anxious', 'stressed', 'neutral', 'anxious', 'stressed', 'neutral', 'anxious'],
  };
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(now);
    date.setDate(now.getDate() - (6 - index));
    return { day: date.toLocaleDateString('en-US', { weekday: 'short' }), date: date.toISOString(), mood: moodCycle[mood][index] };
  });
}

export const demoPatients: PatientSummary[] = [
  { id: 'priya-shah', name: 'Priya Shah', age: 26, scenario: 'sustained-decline', mood: 'low', lastSync: 'now' },
  { id: 'aman-mehta', name: 'Aman Mehta', age: 31, scenario: 'work-stress', mood: 'stressed', lastSync: '1 min ago' },
  { id: 'riya-patel', name: 'Riya Patel', age: 24, scenario: 'balanced', mood: 'calm', lastSync: '2 min ago' },
  { id: 'kabir-shah', name: 'Kabir Shah', age: 35, scenario: 'poor-sleep', mood: 'neutral', lastSync: '4 min ago' },
];

export function makeInitialDemoState(): DemoState {
  const scenarios = Object.fromEntries(demoPatients.map(p => [p.id, p.scenario]));
  const moods = Object.fromEntries(demoPatients.map(p => [p.id, p.mood]));
  const baselines = Object.fromEntries(demoPatients.map(p => [p.id, demoBaseline]));
  return {
    selectedPatientId: 'priya-shah', patients: demoPatients, baselines, scenarios, moods,
    appointments: [{ id: 'appt-demo-1', patientId: 'priya-shah', doctorId: 'dr-rahul', doctorName: 'Dr. Rahul Mehta', startsAt: new Date(Date.now()+60*60*1000).toISOString(), status: 'ready', reason: 'Wellness pattern review', videoRoomId: 'mindsync-priya-shah-demo' }],
    notes: [],
    alerts: [{ id: 'alert-demo-1', patientId: 'priya-shah', level: 'elevated', title: 'Pattern needs review', body: 'Several recent signals moved away from Priya’s personal baseline.', reviewed: false, createdAt: new Date().toISOString() }],
    updatedAt: new Date().toISOString(),
  };
}
