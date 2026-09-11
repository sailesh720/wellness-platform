'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import type { DemoScenario } from '@wellness/core';
import { RiskBadge } from './RiskBadge';
import { demoAction, getDemoState, type EnrichedDemoState } from '@/lib/demo-api';

const scenarios: { value: DemoScenario; label: string; note: string }[] = [
  { value: 'balanced', label: 'Balanced', note: 'Near personal baseline' },
  { value: 'work-stress', label: 'Work stress', note: 'Higher load, lower HRV' },
  { value: 'poor-sleep', label: 'Poor sleep', note: 'Short sleep, lower recovery' },
  { value: 'sustained-decline', label: 'Sustained decline', note: 'Multi-signal deterioration' },
  { value: 'recovery', label: 'Recovery', note: 'Signals trend back toward baseline' },
];

export function DashboardClient() {
  const [state, setState] = useState<EnrichedDemoState | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let active = true;
    const load = async () => { try { const next = await getDemoState(); if (active) setState(next); } catch {} };
    load();
    const id = setInterval(load, 2500);
    return () => { active = false; clearInterval(id); };
  }, []);

  const rows = state?.live ?? [];
  const primary = rows.find(p => p.id === 'priya-shah');
  const elevated = rows.filter(p => p.result.level === 'elevated' || p.result.level === 'urgent').length;
  const stable = rows.filter(p => p.result.level === 'stable').length;
  const upcoming = state?.appointments.filter(a => !['completed','cancelled'].includes(a.status)).length ?? 0;

  const setScenario = async (scenario: DemoScenario) => {
    setBusy(true);
    try { setState(await demoAction('setScenario', { patientId: 'priya-shah', scenario })); }
    finally { setBusy(false); }
  };

  return (
    <div className="page">
      <div className="eyebrow">Live clinician console · demo mode</div>
      <h1 className="h1">See who may need attention — without losing the person behind the data.</h1>
      <p className="lead">Simulated wearable signals, mood and personal baselines are combined into a transparent wellness pattern. This is a review aid, not a diagnosis.</p>

      <div className="grid-4">
        <div className="card stat"><div className="stat-label">Patients monitored</div><div className="stat-value">{rows.length || '—'}</div><div className="stat-note">Demo cohort</div></div>
        <div className="card stat"><div className="stat-label">Need review</div><div className="stat-value">{elevated}</div><div className="stat-note">Elevated or urgent patterns</div></div>
        <div className="card stat"><div className="stat-label">Stable</div><div className="stat-value">{stable}</div><div className="stat-note">Near personal baseline</div></div>
        <div className="card stat"><div className="stat-label">Consultations</div><div className="stat-value">{upcoming}</div><div className="stat-note">Upcoming / ready</div></div>
      </div>

      <div className="grid-2">
        <div>
          <div className="section-title">Patient monitor</div>
          <div className="card list-card">
            {rows.map(patient => (
              <Link href={`/patients/${patient.id}`} key={patient.id} className="patient-row">
                <div className="patient"><div className="avatar">{patient.name.split(' ').map(part => part[0]).join('').slice(0,2)}</div><div><div className="patient-name">{patient.name}</div><div className="small">Age {patient.age} · live sync</div></div></div>
                <RiskBadge level={patient.result.level} />
                <div><div className="small">HRV</div><div className="metric">{patient.reading.hrv} ms</div></div>
                <div><div className="small">Sleep</div><div className="metric">{patient.reading.sleepHours.toFixed(1)} h</div></div>
                <div><div className="small">Mood</div><div className="metric" style={{ textTransform:'capitalize' }}>{patient.mood}</div></div>
                <button className="btn secondary">Review</button>
              </Link>
            ))}
            {!rows.length && <div style={{ padding:20, color:'var(--muted)' }}>Connecting to demo state…</div>}
          </div>
        </div>

        <div>
          <div className="section-title">Wearable data</div>
          <div className="card sim">
            <div className="eyebrow">Hackathon control · Priya Shah {busy ? '· updating…' : '· live'}</div>
            <div style={{ fontSize:25, fontWeight:900, letterSpacing:'-.8px', marginTop:7 }}>Drive the whole system from here</div>
            <div style={{ color:'var(--muted)', fontSize:11, lineHeight:1.55, marginTop:6 }}>Changing this state is written to the shared demo API. The Expo app polls the same state, so the patient and doctor views stay in sync.</div>
            <div className="sim-options">
              {scenarios.map(item => (
                <button key={item.value} className={`sim-option ${primary?.scenario === item.value ? 'active' : ''}`} onClick={() => setScenario(item.value)} disabled={busy}>
                  <b>{item.label}</b><span>{item.note}</span>
                </button>
              ))}
            </div>
            <div style={{ marginTop:18, paddingTop:16, borderTop:'1px solid var(--line)', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
              <div><div className="small">Current pattern score</div><div style={{ fontSize:28, fontWeight:900, marginTop:2 }}>{primary?.result.score ?? '—'}</div></div>
              {primary ? <RiskBadge level={primary.result.level} /> : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
