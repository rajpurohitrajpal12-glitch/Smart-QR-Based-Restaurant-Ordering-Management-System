// Lightweight in-memory Server-Sent Events (SSE) broadcaster
// Pushes real-time order, kitchen, waiter, and table status updates to connected dashboards.

const clients = new Set();

function addClient(res, channel = 'all') {
  const client = { res, channel };
  clients.add(client);

  res.write(`event: connected\ndata: ${JSON.stringify({ ok: true, channel, timestamp: new Date().toISOString() })}\n\n`);

  const heartbeat = setInterval(() => {
    try {
      res.write(`: ping\n\n`);
    } catch (_) {
      clearInterval(heartbeat);
      clients.delete(client);
    }
  }, 25000);

  res.on('close', () => {
    clearInterval(heartbeat);
    clients.delete(client);
  });
}

function broadcast(eventName, payload) {
  const message = `event: ${eventName}\ndata: ${JSON.stringify(payload)}\n\n`;
  for (const client of clients) {
    try {
      client.res.write(message);
    } catch (_) {
      clients.delete(client);
    }
  }
}

module.exports = {
  addClient,
  broadcast
};
