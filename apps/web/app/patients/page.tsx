import Link from 'next/link';
import { AppShell } from '@/components/AppShell';
import { RiskBadge } from '@/components/RiskBadge';
import { enrichedState } from '@/lib/demo-store';

export const dynamic = 'force-dynamic';
export default function PatientsPage() {
  const state = enrichedState();
  return <AppShell><div className="page">
    <div className="eyebrow">Patients</div><h1 className="h1">Every patient, one calm view.</h1>
    <p className="lead">Review pattern changes, recent wearable data, mood check-ins and consultation status without reducing the person to a single score.</p>
    <div className="section-title">Patient list</div>
    <div className="card list-card">{state.live.map(patient => (
      <Link href={`/patients/${patient.id}`} key={patient.id} className="patient-row">
        <div className="patient"><div className="avatar">{patient.name.split(' ').map(x=>x[0]).join('').slice(0,2)}</div><div><div className="patient-name">{patient.name}</div><div className="small">Age {patient.age} · live demo</div></div></div>
        <RiskBadge level={patient.result.level}/><div><div className="small">Score</div><div className="metric">{patient.result.score}</div></div><div><div className="small">HRV</div><div className="metric">{patient.reading.hrv} ms</div></div><div><div className="small">Sleep</div><div className="metric">{patient.reading.sleepHours.toFixed(1)} h</div></div><button className="btn secondary">Open</button>
      </Link>
    ))}</div>
  </div></AppShell>;
}
