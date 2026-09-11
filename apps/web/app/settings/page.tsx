import { AppShell } from '@/components/AppShell';
import { ThemeToggle } from '@/components/ThemeToggle';

export default function SettingsPage() {
  return (
    <AppShell>
      <div className="page">
        <div className="eyebrow">Settings</div>
        <h1 className="h1">Control the experience.</h1>
        <p className="lead">This phase includes light/dark appearance controls and the demo safety model. Data-sharing controls will be connected to Supabase RLS in the backend phase.</p>
        <div className="section-title">Appearance</div>
        <div className="card" style={{ padding: 20, maxWidth: 680, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 20 }}>
          <div><div style={{ fontSize: 14, fontWeight: 900 }}>Light / dark mode</div><div className="small">Preference is stored locally in this browser.</div></div>
          <ThemeToggle />
        </div>
        <div className="section-title">Safety model</div>
        <div className="notice" style={{ maxWidth: 680 }}>This prototype is designed as a wellness-pattern and review aid. It should not claim to diagnose anxiety, depression, self-harm risk, or any other condition from wearable signals. Production escalation logic requires clinical, legal, privacy, and regulatory review.</div>
      </div>
    </AppShell>
  );
}
