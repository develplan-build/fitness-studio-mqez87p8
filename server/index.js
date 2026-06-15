require('dotenv').config();
const express = require('express');
const cors = require('cors');
const stripeRoutes = require('./stripe');
const emailRoutes = require('./email');
const supabaseAdmin = require('./supabase');

const app = express();
const PORT = 4000;

// Webhook Stripe deve usare express.raw PRIMA del body parser JSON
app.use('/api/webhook', express.raw({ type: 'application/json' }), stripeRoutes.webhookHandler);

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/checkout', stripeRoutes.checkoutRouter);
app.use('/api/email', emailRoutes);

// Endpoint di base per verificare lo stato del backend
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Fitness Studio Backend is running' });
});

// Endpoints API standard (restituiscono array vuoti di default per la SaaS pulita)
app.get('/api/members', async (req, res) => {
  // Esempio di utilizzo Supabase se configurato
  if (supabaseAdmin) {
    try {
      const { data, error } = await supabaseAdmin.from('members').select('*');
      if (!error) return res.json(data || []);
    } catch (e) { console.error('Supabase error:', e); }
  }
  res.json([]);
});

app.get('/api/bookings', (req, res) => res.json([]));
app.get('/api/tasks', (req, res) => res.json([]));
app.get('/api/documents', (req, res) => res.json([]));

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Backend in ascolto su http://0.0.0.0:${PORT}`);
});