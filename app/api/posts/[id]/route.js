import { NextResponse } from 'next/server';
import { fetchBackend, readFixture } from '@/lib/data';

export async function GET(_request, { params }) {
  const { id } = await params;
  try {
    const response = await fetchBackend(`/api/posts/${id}/`);
    if (response.ok) return new Response(await response.text(), { status: response.status, headers: { 'Content-Type': response.headers.get('content-type') || 'application/json' } });
  } catch (error) { if (error?.response) return error.response;
    console.info('Post detail backend unavailable; using fixture fallback.', error instanceof Error ? error.message : error);
  }
  const post = (await readFixture('posts.json')).find((item) => item.id === Number(id));
  return post ? NextResponse.json(post) : NextResponse.json({ error: 'Post not found' }, { status: 404 });
}

