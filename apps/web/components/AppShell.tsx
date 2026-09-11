'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ThemeToggle } from './ThemeToggle';

const nav = [
  { href: '/', label: 'Overview', short: 'O' },
  { href: '/patients', label: 'Patients', short: 'P' },
  { href: '/appointments', label: 'Appointments', short: 'A' },
  { href: '/simulation', label: 'Simulation', short: 'L' },
  { href: '/settings', label: 'Settings', short: 'S' },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark" />
          <div className="brand-copy">
            <div className="brand-title">Mindsync</div>
            <div className="brand-sub">Doctor console · demo</div>
          </div>
        </div>
        <nav className="nav">
          {nav.map(item => {
            const active = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
            return (
              <Link key={item.href} href={item.href} className={`nav-link ${active ? 'active' : ''}`}>
                <strong>{item.short}</strong> <span style={{ marginLeft: 8 }}>{item.label}</span>
              </Link>
            );
          })}
        </nav>
        <div className="sidebar-foot">
          <div className="eyebrow">Demo safety</div>
          <div style={{ fontSize: 11, lineHeight: 1.5, marginTop: 7, color: 'var(--muted)' }}>
            Pattern recognition only. Not a diagnosis or emergency monitoring system.
          </div>
        </div>
      </aside>
      <main className="main">
        <div className="topbar">
          <div>
            <div style={{ fontSize: 12, fontWeight: 850 }}>Dr. Rahul Mehta</div>
            <div style={{ fontSize: 10, color: 'var(--muted)', marginTop: 2 }}>Mental wellness consultant · demo profile</div>
          </div>
          <ThemeToggle />
        </div>
        {children}
      </main>
    </div>
  );
}
