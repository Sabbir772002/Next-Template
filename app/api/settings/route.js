import { NextResponse } from 'next/server';
import { fetchBackend, readFixture, writeFixture } from '@/lib/data';

export async function GET() {
  try { const response = await fetchBackend('/api/settings/'); if (response.ok) return NextResponse.json(await response.json()); }
  catch (error) { if (error?.response) return error.response; console.info('Settings backend unavailable; using fixture fallback.', error instanceof Error ? error.message : error); }
  return NextResponse.json(await readFixture('settings.json'));
}

export async function PUT(request) {
  const settings = await request.json();
  try { const response = await fetchBackend('/api/settings/', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(settings) }); if (response.ok) return NextResponse.json(await response.json()); }
  catch (error) { if (error?.response) return error.response; console.info('Settings backend unavailable; saving fixture fallback.', error instanceof Error ? error.message : error); }
  await writeFixture('settings.json', settings);
  return NextResponse.json(settings);
}

