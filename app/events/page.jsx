import { Navbar } from '@/components/Navbar';
import { EventsFeed } from '@/components/EventsFeed';

export default function EventsPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gray-50 px-4 py-12">
        <div className="mx-auto max-w-3xl">
          <h1 className="mb-3 text-4xl font-bold">Server-Sent Events</h1>
          <p className="mb-8 text-gray-600">A live stream from <code>/api/events</code>. Events arrive every two seconds while this page is open.</p>
          <EventsFeed />
        </div>
      </main>
    </>
  );
}
