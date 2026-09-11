'use client';
import type { DemoState, WellnessResult, SensorReading, PatientSummary } from '@wellness/core';

export type LivePatient = PatientSummary & { reading: SensorReading; result: WellnessResult };
export type EnrichedDemoState = DemoState & { live: LivePatient[] };

export async function getDemoState(): Promise<EnrichedDemoState> {
  const res = await fetch('/api/demo', { cache: 'no-store' });
  if (!res.ok) throw new Error('Unable to load demo state');
  return res.json();
}

export async function demoAction(action: string, payload: Record<string, unknown> = {}): Promise<EnrichedDemoState> {
  const res = await fetch('/api/demo', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ action, ...payload }) });
  if (!res.ok) throw new Error('Demo action failed');
  return res.json();
}
