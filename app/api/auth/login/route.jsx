import { NextResponse } from 'next/server';
import { readFixture } from '@/lib/data';

export async function POST(request) {
  const { username, password } = await request.json();
  if (!username || !password) return NextResponse.json({ detail: 'Username and password are required.' }, { status: 400 });

  let tokens;
  let backendUnavailable = false;
  if (process.env.BACKEND_API_URL) {
    try {
      const response = await fetch(new URL('/api/token/', process.env.BACKEND_API_URL), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ username, password }), cache: 'no-store' });
      const result = await response.json();
      if (!response.ok || !result.access || !result.refresh) return NextResponse.json({ detail: result.detail || 'Invalid credentials.' }, { status: response.status || 401 });
      tokens = result;
    } catch (error) { if (error?.response) return error.response;
      backendUnavailable = true;
      console.info('Login backend unavailable; using demo credential fallback.', error instanceof Error ? error.message : error);
    }
  } else {
    backendUnavailable = true;
  }

  if (backendUnavailable) {
    const demo = await readFixture('demo-user.json');
    if (username !== demo.username || password !== demo.password) return NextResponse.json({ detail: 'Use the demo credentials listed in the README.' }, { status: 401 });
    tokens = { access: 'demo-access-token', refresh: 'demo-refresh-token' };
  }

  const response = NextResponse.json({ ok: true, message: backendUnavailable ? 'Demo login successful' : 'Login successful' });
  const secure = process.env.NODE_ENV === 'production';
  response.cookies.set('access_token', tokens.access, { httpOnly: true, secure, sameSite: 'lax', path: '/', maxAge: 60 * 15 });
  response.cookies.set('refresh_token', tokens.refresh, { httpOnly: true, secure, sameSite: 'lax', path: '/', maxAge: 60 * 60 * 24 * 7 });
  return response;
}

