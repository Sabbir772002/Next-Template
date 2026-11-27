import { NextResponse } from 'next/server';
import { fetchBackend, readFixture } from '@/lib/data';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const response = await fetchBackend('/api/products/');
    if (response.ok) return new Response(await response.text(), { status: response.status, headers: { 'Content-Type': response.headers.get('content-type') || 'application/json' } });
  } catch (error) { if (error?.response) return error.response;
    console.info('Products API backend unavailable; using fixture fallback.', error instanceof Error ? error.message : error);
  }
  return NextResponse.json(await readFixture('products.json'));
}

