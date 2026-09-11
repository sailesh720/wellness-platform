'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export function RefreshPatientButton() {
  const router = useRouter();
  const [refreshing, setRefreshing] = useState(false);

  function refreshPatient() {
    setRefreshing(true);
    router.refresh();
    window.setTimeout(() => setRefreshing(false), 650);
  }

  return (
    <button className="btn secondary" onClick={refreshPatient} disabled={refreshing} aria-label="Refresh patient data">
      <span aria-hidden="true">↻</span> {refreshing ? 'Refreshing…' : 'Refresh'}
    </button>
  );
}