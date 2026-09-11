'use client';
import { useState } from 'react';
import { demoAction } from '@/lib/demo-api';

export function PatientActions({ patientId, alertId, appointmentId }: { patientId: string; alertId?: string; appointmentId?: string }) {
  const [note, setNote] = useState('');
  const [status, setStatus] = useState('');

  async function saveNote() {
    if (!note.trim()) return;
    setStatus('Saving…');
    await demoAction('addNote', { patientId, appointmentId: appointmentId ?? '', body: note.trim(), followUp: 'Follow up in 7 days' });
    setNote(''); setStatus('Saved');
  }

  async function review() {
    if (!alertId) return;
    setStatus('Updating…');
    await demoAction('reviewAlert', { alertId });
    setStatus('Alert reviewed');
  }

  return <div style={{ display:'grid', gap:9 }}>
    <textarea value={note} onChange={e=>setNote(e.target.value)} placeholder="Add consultation note…" style={{ minHeight:90, resize:'vertical', border:'1px solid var(--line)', borderRadius:14, padding:12, background:'var(--surface-2)', color:'var(--text)' }} />
    <button className="btn" onClick={saveNote}>Save consultation note</button>
    {alertId ? <button className="btn secondary" onClick={review}>Mark alert reviewed</button> : null}
    {status ? <div className="small">{status}</div> : null}
  </div>;
}
