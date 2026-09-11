const apiBase = process.env.EXPO_PUBLIC_API_BASE_URL?.replace(/\/$/, '');

export async function getDemoState() {
  if (!apiBase) return null;
  const res = await fetch(`${apiBase}/api/demo`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Demo API request failed');
  return res.json();
}

export async function postDemoAction(action: string, payload: Record<string, unknown> = {}) {
  if (!apiBase) return null;
  const res = await fetch(`${apiBase}/api/demo`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ action, patientId: 'priya-shah', ...payload }),
  });
  if (!res.ok) throw new Error('Demo API request failed');
  return res.json();
}

export function hasSharedDemoApi() {
  return Boolean(apiBase);
}
