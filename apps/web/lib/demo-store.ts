import fs from 'node:fs';
import path from 'node:path';
import { calculateWellnessRisk, makeInitialDemoState, scenarioReading, type DemoScenario, type DemoState, type Mood } from '@wellness/core';

const dataDir = path.join(process.cwd(), '.demo-data');
const dataFile = path.join(dataDir, 'state.json');

function ensureStore() {
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
  if (!fs.existsSync(dataFile)) fs.writeFileSync(dataFile, JSON.stringify(makeInitialDemoState(), null, 2));
}

export function readDemoState(): DemoState {
  ensureStore();
  try { return JSON.parse(fs.readFileSync(dataFile, 'utf8')) as DemoState; }
  catch { const state = makeInitialDemoState(); writeDemoState(state); return state; }
}

export function writeDemoState(state: DemoState) {
  ensureStore();
  state.updatedAt = new Date().toISOString();
  fs.writeFileSync(dataFile, JSON.stringify(state, null, 2));
}

export function enrichedState() {
  const state = readDemoState();
  const live = state.patients.map((patient, index) => {
    const scenario = state.scenarios[patient.id] ?? patient.scenario;
    const mood = state.moods[patient.id] ?? patient.mood;
    const baseline = state.baselines[patient.id];
    const reading = scenarioReading(scenario, Math.floor(Date.now()/1000) + index);
    const result = calculateWellnessRisk(reading, baseline, mood);
    return { ...patient, scenario, mood, reading, result };
  });
  return { ...state, live };
}

export function mutateDemoState(action: string, payload: Record<string, unknown>) {
  const state = readDemoState();
  const patientId = String(payload.patientId ?? state.selectedPatientId);

  if (action === 'setScenario') state.scenarios[patientId] = String(payload.scenario) as DemoScenario;
  if (action === 'setMood') state.moods[patientId] = String(payload.mood) as Mood;
  if (action === 'selectPatient') state.selectedPatientId = patientId;
  if (action === 'reset') return writeAndReturn(makeInitialDemoState());
  if (action === 'bookAppointment') {
    const id = `appt-${Date.now()}`;
    state.appointments.unshift({
      id, patientId, doctorId: 'dr-rahul', doctorName: 'Dr. Rahul Mehta',
      startsAt: String(payload.startsAt ?? new Date(Date.now()+60*60*1000).toISOString()),
      status: 'scheduled', reason: String(payload.reason ?? 'Wellness consultation'), videoRoomId: `mindsync-${patientId}-${id}`,
    });
  }
  if (action === 'setAppointmentStatus') {
    const appt = state.appointments.find(a => a.id === String(payload.appointmentId));
    if (appt) appt.status = payload.status as typeof appt.status;
  }
  if (action === 'addNote') {
    state.notes.unshift({ id: `note-${Date.now()}`, patientId, appointmentId: String(payload.appointmentId ?? ''), body: String(payload.body ?? ''), followUp: payload.followUp ? String(payload.followUp) : undefined, createdAt: new Date().toISOString() });
  }
  if (action === 'reviewAlert') {
    const alert = state.alerts.find(a => a.id === String(payload.alertId));
    if (alert) alert.reviewed = true;
  }
  writeDemoState(state);
  return enrichedState();
}

function writeAndReturn(state: DemoState) { writeDemoState(state); return enrichedState(); }
