export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function GET(request) {
  const encoder = new TextEncoder();
  let count = 0;
  let interval;

  const stream = new ReadableStream({
    start(controller) {
      controller.enqueue(encoder.encode('retry: 3000\n\n'));
      interval = setInterval(() => {
        count += 1;
        const event = { id: count, message: `Demo update ${count}`, sentAt: new Date().toISOString() };
        controller.enqueue(encoder.encode(`id: ${count}\nevent: update\ndata: ${JSON.stringify(event)}\n\n`));
      }, 2000);
      request.signal.addEventListener('abort', () => {
        clearInterval(interval);
        controller.close();
      }, { once: true });
    },
    cancel() {
      clearInterval(interval);
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
    },
  });
}
