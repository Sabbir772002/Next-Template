import { NextResponse } from 'next/server';

const DJANGO_BACKEND = 'http://127.0.0.1:8000';

export async function POST(request) {
  try {
    const { username, password } = await request.json();

    if (!username || !password) {
      return NextResponse.json(
        { detail: 'Username and password are required.' },
        { status: 400 }
      );
    }

    // Call Django backend from server-side
    const backendRes = await fetch(`${DJANGO_BACKEND}/api/token/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });

    const data = await backendRes.json();

    if (!backendRes.ok || !data?.access || !data?.refresh) {
      return NextResponse.json(
        { detail: data?.detail || 'Invalid credentials.' },
        { status: backendRes.status || 401 }
      );
    }

    // Tokens received server-side only - never exposed to client
    const response = NextResponse.json({ ok: true, message: 'Login successful' });
    const isProd = process.env.NODE_ENV === 'production';

    // Set httpOnly cookies
    response.cookies.set('access_token', data.access, {
      httpOnly: true,
      secure: isProd,
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 15, // 15 minutes
    });

    response.cookies.set('refresh_token', data.refresh, {
      httpOnly: true,
      secure: isProd,
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    return response;
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { detail: 'An error occurred during login.' },
      { status: 500 }
    );
  }
}
