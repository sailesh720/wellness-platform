'use client';

import { useEffect, useState } from 'react';
import type { EnrichedDemoState } from '@/lib/demo-api';
import { getDemoState } from '@/lib/demo-api';
import { RiskBadge } from './RiskBadge';

const sensorLabels = [
  ['heartRate', 'Heart rate', 'bpm'],
  ['restingHeartRate', 'Resting HR', 'bpm'],
  ['hrv', 'HRV', 'ms'],
  ['spo2', 'SpO2', '%'],
  ['skinTemperature', 'Skin temp', '°C'],
  ['sleepHours', 'Sleep', 'h'],
  ['activitySteps', 'Steps', ''],
] as const;

function sensorValue(key: (typeof sensorLabels)[number][0], reading: EnrichedDemoState['live'][number]['reading']) {
  const value = reading[key];
  if (key === 'sleepHours') return Number(value).toFixed(1);
  if (key === 'activitySteps') return Number(value).toLocaleString();
  if (key === 'skinTemperature' || key === 'hrv' || key === 'heartRate') return Number(value).toFixed(1);
  return String(value);
}

export function SimulationClient() {
  const [state, setState] = useState<EnrichedDemoState | null>(null);
  const [running, setRunning] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    let interval: ReturnType<typeof setInterval> | undefined;

    const load = async () => {
      try {
        const next = await getDemoState();
        if (active) {
          setState(next);
          setError('');
        }
      } catch {
        if (active) setError('Unable to connect to the simulator API.');
      }
    };

    load();
    if (running) interval = setInterval(load, 1000);
    return () => {
      active = false;
      if (interval) clearInterval(interval);
    };
  }, [running]);

  return (
    <div className="page">
      <div className="eyebrow">Live wearable data · demo mode</div>
      <div className="simulation-heading">
        <div>
          <h1 className="h1">Wearable data</h1>
          <p className="lead">Watch every patient&apos;s simulated sensor stream update in one place. This data is for demonstration and is not medical monitoring.</p>
        </div>
        <div className="simulation-controls">
          <span className={`simulation-status ${running ? 'is-live' : 'is-paused'}`}><span className="dot" />{running ? 'Simulation live' : 'Simulation paused'}</span>
          <button className={`btn ${running ? 'secondary' : ''}`} onClick={() => setRunning(value => !value)}>{running ? 'Stop simulation' : 'Start simulation'}</button>
        </div>
      </div>

      <div className="simulation-summary">
        <div><span className="small">Patients streaming</span><strong>{state?.live.length ?? '—'}</strong></div>
        <div><span className="small">Refresh rate</span><strong>{running ? '1 second' : 'Paused'}</strong></div>
        <div><span className="small">Last API update</span><strong>{state ? new Date(state.updatedAt).toLocaleTimeString() : '—'}</strong></div>
      </div>

      {error ? <div className="notice" style={{ marginTop: 18 }}>{error}</div> : null}

      <div className="simulation-grid">
        {state?.live.map(patient => (
          <a className="card sensor-card" key={patient.id} href={`/patients/${patient.id}`}>
            <div className="sensor-card-header">
              <div className="patient">
                <div className="avatar">{patient.name.split(' ').map(part => part[0]).join('').slice(0, 2)}</div>
                <div><div className="patient-name">{patient.name}</div><div className="small">Age {patient.age} · {patient.scenario.replace('-', ' ')}</div></div>
              </div>
              <RiskBadge level={patient.result.level} />
            </div>
            <div className="sensor-grid">
              {sensorLabels.map(([key, label, unit]) => <div className="sensor-value" key={key}><span>{label}</span><strong>{sensorValue(key, patient.reading)} <em>{unit}</em></strong></div>)}
            </div>
            <div className="sensor-card-footer"><span>Pattern score <b>{patient.result.score}</b></span><span>{new Date(patient.reading.timestamp).toLocaleTimeString()}</span></div>
          </a>
        ))}
      </div>
      {!state && !error ? <div className="card simulation-empty">Connecting to live sensor streams…</div> : null}
    </div>
  );
}