import { NextRequest, NextResponse } from 'next/server';
import { enrichedState, mutateDemoState } from '@/lib/demo-store';

export const dynamic = 'force-dynamic';

export async function GET() {
  return NextResponse.json(enrichedState(), { headers: { 'Cache-Control': 'no-store' } });
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => ({}));
  if (!body.action) return NextResponse.json({ error: 'action is required' }, { status: 400 });
  return NextResponse.json(mutateDemoState(String(body.action), body));
}
