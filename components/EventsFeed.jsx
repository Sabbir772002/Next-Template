'use client';

import { useEffect, useState } from 'react';

export function EventsFeed() {
  const [events, setEvents] = useState([]);
  const [status, setStatus] = useState('Connecting…');

  useEffect(() => {
    const source = new EventSource('/api/events');
    source.addEventListener('open', () => setStatus('Connected'));
    source.addEventListener('update', (event) => {
      setEvents((current) => [JSON.parse(event.data), ...current].slice(0, 20));
    });
    source.addEventListener('error', () => setStatus('Reconnecting…'));
    return () => source.close();
  }, []);

  return (
    <section className="rounded-xl bg-white p-6 shadow">
      <p className="mb-4 text-sm font-medium text-blue-700" aria-live="polite">{status}</p>
      {events.length === 0 ? <p className="text-gray-500">Waiting for the first event…</p> : (
        <ol className="space-y-3">
          {events.map((event) => <li key={event.id} className="rounded-lg border border-gray-200 p-4">
            <p className="font-semibold">{event.message}</p>
            <time className="text-sm text-gray-500">{new Date(event.sentAt).toLocaleTimeString()}</time>
          </li>)}
        </ol>
      )}
    </section>
  );
}
