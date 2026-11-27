import { Navbar } from '@/components/Navbar';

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

export default async function ApiPage({ searchParams }) {
  const params = await searchParams;
  const token = params?.token;
  const result = await checkBackend('/api/', token);
  return <><Navbar /><main className="min-h-screen bg-slate-100 px-4 py-10"><section className="mx-auto w-full max-w-4xl rounded-xl bg-white p-6 shadow"><h1 className="mb-2 text-2xl font-bold text-slate-800">Backend API Check</h1><p className="mb-6 text-sm text-slate-600">Configure BACKEND_API_URL in your environment to enable this example.</p><p className="mb-4 rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm"><strong>Status:</strong> {result.status} · <strong>Token:</strong> {token ? 'query parameter' : 'none'}</p><h2 className="mb-2 text-lg font-semibold text-slate-800">Response body</h2><pre className="overflow-x-auto rounded-lg bg-slate-900 p-4 text-sm text-slate-100">{result.body}</pre></section></main></>;
}
