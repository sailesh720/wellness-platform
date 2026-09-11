import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { calculateWellnessRisk, demoBaseline, scenarioReading, type DemoScenario, type Mood } from '@wellness/core';

type DemoContextValue = {
  scenario: DemoScenario;
  setScenario: (scenario: DemoScenario) => void;
  mood: Mood;
  setMood: (mood: Mood) => void;
  reading: ReturnType<typeof scenarioReading>;
  result: ReturnType<typeof calculateWellnessRisk>;
  liveReading: ReturnType<typeof scenarioReading>;
  liveResult: ReturnType<typeof calculateWellnessRisk>;
  connected: boolean;
  syncing: boolean;
  refresh: () => Promise<void>;
};

const DemoContext = createContext<DemoContextValue | null>(null);
const apiBase = process.env.EXPO_PUBLIC_API_BASE_URL?.replace(/\/$/, '');

export function DemoProvider({ children }: { children: React.ReactNode }) {
  const [scenario, setScenarioLocal] = useState<DemoScenario>('balanced');
  const [mood, setMoodLocal] = useState<Mood>('calm');
  const [connected, setConnected] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [liveReading, setLiveReading] = useState<ReturnType<typeof scenarioReading> | null>(null);
  const [liveResult, setLiveResult] = useState<ReturnType<typeof calculateWellnessRisk> | null>(null);

  const pull = useCallback(async () => {
    if (!apiBase) return;
    setSyncing(true);
    try {
      const res = await fetch(`${apiBase}/api/demo`, { cache: 'no-store' });
      const state = await res.json();
      const patient = state.live?.find((p: { id: string }) => p.id === 'priya-shah');
      if (patient) {
        setScenarioLocal(patient.scenario);
        setMoodLocal(patient.mood);
        setLiveReading(patient.reading);
        setLiveResult(patient.result);
        setConnected(true);
      }
    } catch {
      setConnected(false);
    } finally {
      setSyncing(false);
    }
  }, []);

  useEffect(() => {
    pull();
    if (!apiBase) return;
    const id = setInterval(pull, 2500);
    return () => clearInterval(id);
  }, [pull]);

  const post = useCallback(async (action: string, payload: Record<string, unknown>) => {
    if (!apiBase) return;
    try {
      await fetch(`${apiBase}/api/demo`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ action, patientId: 'priya-shah', ...payload }) });
      setConnected(true);
    } catch { setConnected(false); }
  }, []);

  const setScenario = useCallback((next: DemoScenario) => {
    setScenarioLocal(next);
    void post('setScenario', { scenario: next });
  }, [post]);

  const setMood = useCallback((next: Mood) => {
    setMoodLocal(next);
    void post('setMood', { mood: next });
  }, [post]);

  const reading = useMemo(() => scenarioReading(scenario), [scenario]);
  const result = useMemo(() => calculateWellnessRisk(reading, demoBaseline, mood), [reading, mood]);

  return <DemoContext.Provider value={{ scenario, setScenario, mood, setMood, reading, result, liveReading: liveReading ?? reading, liveResult: liveResult ?? result, connected, syncing, refresh: pull }}>{children}</DemoContext.Provider>;
}

export function useDemo() {
  const value = useContext(DemoContext);
  if (!value) throw new Error('useDemo must be used inside DemoProvider');
  return value;
}
