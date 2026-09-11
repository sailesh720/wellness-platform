'use client';

import { useEffect, useState } from 'react';
import type { EnrichedDemoState } from '@/lib/demo-api';
import { getDemoState } from '@/lib/demo-api';

const sensors = [
  ['heartRate', 'Heart rate', 'bpm'],
  ['restingHeartRate', 'Resting HR', 'bpm'],
  ['hrv', 'HRV', 'ms'],
  ['spo2', 'SpO2', '%'],
  ['skinTemperature', 'Skin temp', '°C'],
  ['sleepHours', 'Sleep', 'h'],
  ['activitySteps', 'Activity', 'steps'],
] as const;

function formatValue(key: (typeof sensors)[number][0], reading: EnrichedDemoState['live'][number]['reading']) {
  const value = reading[key];
  if (key === 'sleepHours') return Number(value).toFixed(1);
  if (key === 'activitySteps') return Number(value).toLocaleString();
  if (key === 'heartRate' || key === 'restingHeartRate' || key === 'hrv' || key === 'skinTemperature') return Number(value).toFixed(1);
  return String(value);
}

export function PatientLiveSensors({ patientId }: { patientId: string }) {
  const [patient, setPatient] = useState<EnrichedDemoState['live'][number] | null>(null);

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const state = await getDemoState();
        const next = state.live.find(item => item.id === patientId);
        if (active && next) setPatient(next);
      } catch {
        // Keep the last successful reading visible during transient API failures.
      }
    };
    load();
    const interval = setInterval(load, 1000);
    return () => {
      active = false;
      clearInterval(interval);
    };
  }, [patientId]);

  return (
    <div className="patient-live-panel">
      <div className="patient-live-heading"><div><div className="eyebrow">Live wearable data</div><div className="section-subtitle">Streaming from the shared simulator</div></div><span className="simulation-status is-live"><span className="dot" />Live</span></div>
      <div className="sensor-grid">
        {sensors.map(([key, label, unit]) => <div className="sensor-value" key={key}><span>{label}</span><strong>{patient ? formatValue(key, patient.reading) : '—'} <em>{unit}</em></strong></div>)}
      </div>
      <div className="sensor-card-footer"><span>Pattern score <b>{patient?.result.score ?? '—'}</b></span><span>{patient ? `Updated ${new Date(patient.reading.timestamp).toLocaleTimeString()}` : 'Connecting…'}</span></div>
    </div>
  );
}