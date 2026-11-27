import fs from 'node:fs/promises';
import path from 'node:path';

const dataDirectory = path.join(process.cwd(), 'data');

export async function readFixture(name) {
  const content = await fs.readFile(path.join(dataDirectory, name), 'utf8');
  return JSON.parse(content);
}

export async function writeFixture(name, value) {
  await fs.writeFile(path.join(dataDirectory, name), `${JSON.stringify(value, null, 2)}\n`, 'utf8');
}

export async function fetchBackend(pathname, init = {}) {
  const baseUrl = process.env.BACKEND_API_URL;
  if (!baseUrl) throw new Error('BACKEND_API_URL is not configured');
  const response = await fetch(new URL(pathname, baseUrl), { ...init, cache: 'no-store' });
  if (!response.ok) throw new BackendHttpError(response);
  return response;
}

export class BackendHttpError extends Error {
  constructor(response) {
    super(`Backend returned ${response.status}`);
    this.response = response;
  }
}

export async function fetchAppApi(pathname) {
  const { headers } = await import('next/headers');
  const requestHeaders = await headers();
  const host = requestHeaders.get('x-forwarded-host') || requestHeaders.get('host');
  const protocol = requestHeaders.get('x-forwarded-proto') || 'http';
  if (!host) throw new Error('Request host is not available');
  const response = await fetch(`${protocol}://${host}/api/${pathname}`, { cache: 'no-store' });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`API request failed: ${response.status}`);
  return response.json();
}
