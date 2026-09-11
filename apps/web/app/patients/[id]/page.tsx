import Link from 'next/link';
import type { CSSProperties } from 'react';
import { notFound } from 'next/navigation';
import { AppShell } from '@/components/AppShell';
import { RiskBadge } from '@/components/RiskBadge';
import { PatientActions } from '@/components/PatientActions';
import { RefreshPatientButton } from '@/components/RefreshPatientButton';
import { PatientLiveSensors } from '@/components/PatientLiveSensors';
import { enrichedState } from '@/lib/demo-store';
import { videoRoomUrl } from '@/lib/video';
import { weeklyWellnessTrend } from '@wellness/core';

export const dynamic = 'force-dynamic';
export default async function PatientDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const state = enrichedState();
  const patient = state.live.find(p=>p.id===id);
  if (!patient) notFound();
  const baseline = state.baselines[id];
  const appt = state.appointments
    .filter(a=>a.patientId===id && !['completed','cancelled'].includes(a.status))
    .sort((a, b) => Date.parse(b.startsAt) - Date.parse(a.startsAt))[0];
  const alert = state.alerts.find(a=>a.patientId===id && !a.reviewed);
  const notes = state.notes.filter(n=>n.patientId===id);
  const videoUrl = videoRoomUrl(appt?.videoRoomId || `mindsync-${id}-demo`, 'Dr. Rahul Mehta');
  const trendLog = weeklyWellnessTrend(patient.scenario, baseline, patient.mood);
  const maxTrend = Math.max(...trendLog.map(point => point.score), 1);

  return <AppShell><div className="page">
    <Link href="/patients" style={{ fontSize:11, color:'var(--muted)', fontWeight:800 }}>← Back to patients</Link>
    <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-end', gap:18, marginTop:18, flexWrap:'wrap' }}>
      <div><div className="eyebrow">Patient profile · live demo</div><h1 className="h1" style={{ marginBottom:7 }}>{patient.name}</h1><div className="lead">Age {patient.age} · Virtual band connected · Mood: {patient.mood}</div></div>
      <div style={{ display:'flex', gap:9, alignItems:'center', flexWrap:'wrap' }}><RiskBadge level={patient.result.level}/><RefreshPatientButton /><a href={videoUrl} target="_blank" rel="noreferrer" className="btn" style={{ display:'inline-flex', alignItems:'center' }}>Start video consultation</a></div>
    </div>

    <div className="grid-2">
      <div className="card risk-hero">
        <div className="ring" style={{ '--score': patient.result.score } as CSSProperties}><div className="ring-center"><div className="ring-score">{patient.result.score}</div><div className="ring-label">Pattern score</div></div></div>
        <div><div className="eyebrow">Why this is flagged</div><div style={{ fontSize:29, fontWeight:900, letterSpacing:'-1px', marginTop:8 }}>A pattern for review, not a diagnosis.</div><div className="explain-list">{patient.result.explanations.map((item,i)=><div className="explain" key={item}><div className="explain-num">{String(i+1).padStart(2,'0')}</div><div>{item}</div></div>)}</div></div>
      </div>
      <div className="card" style={{ padding:20 }}><div className="eyebrow">Care context</div><div style={{ fontSize:22, fontWeight:900, marginTop:7 }}>Review, confirm, decide together.</div><p className="lead" style={{ fontSize:12 }}>Wearable signals can change for many reasons. Confirm context with the patient before escalating.</p>{alert ? <div className="notice" style={{ marginTop:17 }}><b>{alert.title}</b><br/>{alert.body}</div> : <div className="notice" style={{ marginTop:17 }}>No unreviewed alert for this patient.</div>}</div>
    </div>

    <div className="detail-grid">
      <div className="card detail-metric"><div className="eyebrow">Heart rate</div><div className="value">{patient.reading.heartRate} <span style={{fontSize:12,color:'var(--muted)'}}>bpm</span></div><div className="small">Current simulated reading</div></div>
      <div className="card detail-metric"><div className="eyebrow">HRV</div><div className="value">{patient.reading.hrv} <span style={{fontSize:12,color:'var(--muted)'}}>ms</span></div><div className="small">Baseline {baseline.hrv} ms</div></div>
      <div className="card detail-metric"><div className="eyebrow">Sleep</div><div className="value">{patient.reading.sleepHours.toFixed(1)} <span style={{fontSize:12,color:'var(--muted)'}}>h</span></div><div className="small">Baseline {baseline.sleepHours} h</div></div>
      <div className="card detail-metric"><div className="eyebrow">Resting HR</div><div className="value">{patient.reading.restingHeartRate} <span style={{fontSize:12,color:'var(--muted)'}}>bpm</span></div><div className="small">Baseline {baseline.restingHeartRate} bpm</div></div>
      <div className="card detail-metric"><div className="eyebrow">SpO₂</div><div className="value">{patient.reading.spo2}<span style={{fontSize:12,color:'var(--muted)'}}>%</span></div><div className="small">Simulated wearable input</div></div>
      <div className="card detail-metric"><div className="eyebrow">Activity</div><div className="value">{patient.reading.activitySteps.toLocaleString()}</div><div className="small">Baseline {baseline.activitySteps.toLocaleString()} steps</div></div>
    </div>

    <PatientLiveSensors patientId={id} />

    <div className="grid-2">
      <div><div className="section-title">7-day direction</div><div className="card"><div className="chart">{trendLog.map(point=><div key={point.date} className="bar" title={`${point.day}: score ${point.score}`} style={{height:`${Math.max(12, (point.score / maxTrend) * 100)}%`}}/>)}</div><div className="chart-labels">{trendLog.map(point=><div key={point.date}>{point.day}</div>)}</div><div className="trend-log">{trendLog.map(point=><span key={point.date}>{point.score}</span>)}</div></div></div>
      <div><div className="section-title">Consultation actions</div><div className="card" style={{padding:18}}><a href={videoUrl} target="_blank" rel="noreferrer" className="btn" style={{display:'grid',placeItems:'center',marginBottom:10}}>Open shared video room</a><PatientActions patientId={id} alertId={alert?.id} appointmentId={appt?.id}/>{notes.length ? <div style={{marginTop:14}}><div className="eyebrow">Recent notes</div>{notes.slice(0,3).map(n=><div className="explain" key={n.id}>{n.body}</div>)}</div> : null}</div></div>
    </div>
  </div></AppShell>;
}
