import { AppShell } from '@/components/AppShell';
import { enrichedState } from '@/lib/demo-store';
import { videoRoomUrl } from '@/lib/video';

export const dynamic = 'force-dynamic';
export default function AppointmentsPage() {
  const state = enrichedState();
  return <AppShell><div className="page">
    <div className="eyebrow">Appointments</div><h1 className="h1">Consultations and follow-ups.</h1>
    <p className="lead">The demo uses hosted Jitsi rooms, so Expo Go and the doctor browser can join the same call without a custom native build.</p>
    <div className="section-title">Schedule</div>
    <div className="card list-card">{state.appointments.map(appt => {
      const patient = state.patients.find(p=>p.id===appt.patientId);
      const date = new Date(appt.startsAt);
      return <div key={appt.id} className="patient-row" style={{ gridTemplateColumns:'.7fr 1.3fr 1.5fr .8fr auto' }}>
        <div className="metric">{date.toLocaleTimeString([], { hour:'2-digit', minute:'2-digit' })}</div>
        <div className="patient"><div className="avatar">{patient?.name.split(' ').map(x=>x[0]).join('').slice(0,2)}</div><div><div className="patient-name">{patient?.name}</div><div className="small">Video consultation</div></div></div>
        <div><div className="small">Reason</div><div className="metric">{appt.reason || 'Wellness review'}</div></div>
        <span className={`badge ${appt.status==='ready'?'stable':'watch'}`}><span className="dot"/>{appt.status.replace('_',' ')}</span>
        <a href={videoRoomUrl(appt.videoRoomId, 'Dr. Rahul Mehta')} target="_blank" rel="noreferrer" className="btn" style={{ display:'inline-flex', alignItems:'center' }}>{appt.status==='ready'?'Start':'Open'}</a>
      </div>;
    })}</div>
  </div></AppShell>;
}
