import type { RiskLevel } from '@wellness/core';

const copy: Record<RiskLevel, string> = {
  stable: 'Stable',
  watch: 'Watch',
  elevated: 'Elevated',
  urgent: 'Urgent review',
};

export function RiskBadge({ level }: { level: RiskLevel }) {
  return <span className={`badge ${level}`}><span className="dot" />{copy[level]}</span>;
}
