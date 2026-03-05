import { cookies } from 'next/headers';

export const dynamic = 'force-dynamic';

const ENDPOINT = 'http://127.0.0.1:8000/api/';

function formatJson(value) {
  try {
    return JSON.stringify(value, null, 2);
  } catch {
    return String(value);
  }
}

export default async function ApiPage({ searchParams }) {
  const params = await searchParams;
  const cookieStore = await cookies();

  const tokenFromQuery = params?.token;
  const tokenFromCookie = cookieStore.get('access_token')?.value;
  const token = tokenFromQuery || tokenFromCookie;

  const response = await fetch(ENDPOINT, {
    method: 'GET',
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    cache: 'no-store',
  });

  const rawBody = await response.text();
  let parsedBody = rawBody;
  try {
    parsedBody = JSON.parse(rawBody);
  } catch {
    // Keep plain text body when response is not JSON.
  }

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10">
      <section className="mx-auto w-full max-w-4xl rounded-xl bg-white p-6 shadow">
        <h1 className="mb-2 text-2xl font-bold text-slate-800">SSR API Endpoint Check</h1>
        <p className="mb-6 text-sm text-slate-600">Backend URL: {ENDPOINT}</p>

        <div className="mb-4 rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm">
          <p><strong>Status:</strong> {response.status} {response.statusText}</p>
          <p><strong>Token source:</strong> {tokenFromQuery ? 'query (?token=...)' : tokenFromCookie ? 'cookie (access_token)' : 'none'}</p>
        </div>

        <h2 className="mb-2 text-lg font-semibold text-slate-800">Response Body</h2>
        <pre className="overflow-x-auto rounded-lg bg-slate-900 p-4 text-sm text-slate-100">
{formatJson(parsedBody)}
        </pre>
      </section>
    </main>
  );
}