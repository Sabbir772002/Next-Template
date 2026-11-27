import { NextResponse } from 'next/server';
import { fetchBackend, readFixture, writeFixture } from '@/lib/data';

export const dynamic = 'force-dynamic';

export async function PATCH(request, { params }) {
  const { id } = await params;
  const body = await request.json();
  try {
    const upstream = await fetchBackend(`/api/v1/gaja-dealers/${id}/`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    if (upstream.ok) return NextResponse.json(await upstream.json(), { status: upstream.status });
    return NextResponse.json(await upstream.json(), { status: upstream.status });
  } catch (error) { if (error?.response) return error.response; console.info('Dealer backend unavailable; updating fixture fallback.', error instanceof Error ? error.message : error); }
  const dealers = await readFixture('dealers.json');
  const index = dealers.findIndex((dealer) => dealer.id === Number(id));
  if (index === -1) return NextResponse.json({ error: 'Dealer not found' }, { status: 404 });
  dealers[index] = { ...dealers[index], ...body, id: Number(id) };
  await writeFixture('dealers.json', dealers);
  return NextResponse.json(dealers[index]);
}

export async function DELETE(_request, { params }) {
  const { id } = await params;
  try {
    const upstream = await fetchBackend(`/api/v1/gaja-dealers/${id}/`, { method: 'DELETE' });
    if (upstream.ok) return NextResponse.json({ message: 'Dealer deleted successfully' }, { status: upstream.status === 204 ? 200 : upstream.status });
    return NextResponse.json(await upstream.json(), { status: upstream.status });
  } catch (error) { if (error?.response) return error.response; console.info('Dealer backend unavailable; deleting fixture fallback.', error instanceof Error ? error.message : error); }
  const dealers = await readFixture('dealers.json');
  const remaining = dealers.filter((dealer) => dealer.id !== Number(id));
  if (remaining.length === dealers.length) return NextResponse.json({ error: 'Dealer not found' }, { status: 404 });
  await writeFixture('dealers.json', remaining);
  return NextResponse.json({ message: 'Dealer deleted successfully' });
}

