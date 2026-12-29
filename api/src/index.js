import express from 'express';
import { initDb } from './db.js';
import { seed } from './seed.js';
import catalog from './routes/catalog.js';
import account from './routes/account.js';
import checkout from './routes/checkout.js';
import admin from './routes/admin.js';

const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (req, res) => res.json({ ok: true, service: 'aurelia-api' }));

app.use('/api', catalog);
app.use('/api', account);
app.use('/api', checkout);
app.use('/api', admin);

app.use('/api', (req, res) => res.status(404).json({ error: 'Not found' }));

// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error('[api]', err.message);
  res.status(err.status || 500).json({ error: err.message || 'Something went wrong.' });
});

const PORT = Number(process.env.PORT || 4000);

async function start() {
  await initDb();
  await seed();
  app.listen(PORT, '0.0.0.0', () => console.log(`[api] listening on ${PORT}`));
}

start().catch((err) => {
  console.error('[api] failed to start', err);
  process.exit(1);
});
