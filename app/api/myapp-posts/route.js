import { NextResponse } from 'next/server';
import { fetchBackend, readFixture } from '@/lib/data';

export async function GET() {
  try { const response = await fetchBackend('/api/myapp-posts/'); if (response.ok) return NextResponse.json(await response.json()); }
  catch (error) { if (error?.response) return error.response; console.info('Posts backend unavailable; using fixture fallback.', error instanceof Error ? error.message : error); }
  return NextResponse.json(await readFixture('myapp-posts.json'));
}

