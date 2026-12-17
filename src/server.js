require('dotenv').config();
const app = require('./app');
const { seedDatabase } = require('../database/setup');

const PORT = Number(process.env.PORT || 5000);

async function start() {
  try {
    await seedDatabase({ reset: false });
    app.listen(PORT, () => {
      console.log(`Smart QR Restaurant API running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
}

start();
