import { cookies } from 'next/headers';
import { Navbar } from '@/components/Navbar';

export const dynamic = 'force-dynamic';

async function checkBackend(path, token) {
  const baseUrl = process.env.BACKEND_API_URL;
  if (!baseUrl) return { status: 'Not configured', body: 'Set BACKEND_API_URL to connect a backend.' };
  try {
    const response = await fetch(new URL(path, baseUrl), { headers: token ? { Authorization: `Bearer ${token}` } : {}, cache: 'no-store' });
    return { status: `${response.status} ${response.statusText}`, body: await response.text() };
  } catch {
    return { status: 'Unavailable', body: 'The configured backend could not be reached.' };
  }
}

export default async function CheckPage() {
  const token = (await cookies()).get('access_token')?.value;
  const result = await checkBackend('/check/', token);
  return <><Navbar /><main className="min-h-screen bg-slate-100 px-4 py-10"><section className="mx-auto w-full max-w-4xl rounded-xl bg-white p-6 shadow"><h1 className="mb-2 text-2xl font-bold text-slate-800">Backend Connection Check</h1><p className="mb-6 text-sm text-slate-600">Configure BACKEND_API_URL in your environment to enable this example.</p><div className="mb-4 rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm"><p><strong>Status:</strong> {result.status}</p><p><strong>Token:</strong> {token ? 'access token cookie' : 'none'}</p></div><h2 className="mb-2 text-lg font-semibold text-slate-800">Response</h2><pre className="overflow-x-auto rounded-lg bg-slate-900 p-4 text-sm text-slate-100">{result.body}</pre></section></main></>;
}
