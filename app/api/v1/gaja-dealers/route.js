import { NextResponse } from 'next/server';
import { fetchBackend, readFixture, writeFixture } from '@/lib/data';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const page = Math.max(1, Number(searchParams.get('page')) || 1);
  const pageSize = Math.min(100, Math.max(1, Number(searchParams.get('page_size')) || 10));
  try {
    const upstream = await fetchBackend(`/api/v1/gaja-dealers/?page=${page}&page_size=${pageSize}`);
    if (upstream.ok) return NextResponse.json(await upstream.json(), { status: upstream.status });
  } catch (error) { if (error?.response) return error.response; console.info('Dealer backend unavailable; using fixture fallback.', error instanceof Error ? error.message : error); }
  const dealers = await readFixture('dealers.json');
  const count = dealers.length;
  const pageCount = Math.ceil(count / pageSize);
  return NextResponse.json({ count, next: page < pageCount ? `?page=${page + 1}&page_size=${pageSize}` : null, previous: page > 1 ? `?page=${page - 1}&page_size=${pageSize}` : null, results: dealers.slice((page - 1) * pageSize, page * pageSize) });
}

export async function POST(request) {
  const body = await request.json();
  if (!body.name || !body.location || !body.contact_info) return NextResponse.json({ error: 'Name, location, and contact information are required.' }, { status: 400 });
  try {
    const upstream = await fetchBackend('/api/v1/gaja-dealers/', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    if (upstream.ok) return NextResponse.json(await upstream.json(), { status: upstream.status });
  } catch (error) { if (error?.response) return error.response; console.info('Dealer backend unavailable; saving fixture fallback.', error instanceof Error ? error.message : error); }
  const dealers = await readFixture('dealers.json');
  const dealer = { ...body, id: Math.max(0, ...dealers.map((item) => item.id)) + 1 };
  dealers.push(dealer);
  await writeFixture('dealers.json', dealers);
  return NextResponse.json(dealer, { status: 201 });
}

