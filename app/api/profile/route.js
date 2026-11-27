import { NextResponse } from 'next/server';
import { fetchBackend, readFixture, writeFixture } from '@/lib/data';

export async function GET() {
  try { const response = await fetchBackend('/api/profile/'); if (response.ok) return NextResponse.json(await response.json()); }
  catch (error) { if (error?.response) return error.response; console.info('Profile backend unavailable; using fixture fallback.', error instanceof Error ? error.message : error); }
  return NextResponse.json(await readFixture('profile.json'));
}

export async function PUT(request) {
  const profile = await request.json();
  try { const response = await fetchBackend('/api/profile/', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(profile) }); if (response.ok) return NextResponse.json(await response.json()); }
  catch (error) { if (error?.response) return error.response; console.info('Profile backend unavailable; saving fixture fallback.', error instanceof Error ? error.message : error); }
  await writeFixture('profile.json', profile);
  return NextResponse.json(profile);
}

