const express = require('express');
const Stripe = require('stripe');

const stripe = process.env.STRIPE_SECRET_KEY ? Stripe(process.env.STRIPE_SECRET_KEY) : null;
const checkoutRouter = express.Router();

checkoutRouter.post('/', async (req, res) => {
  if (!stripe) {
    return res.status(503).json({ error: 'Stripe non configurato: aggiungi STRIPE_SECRET_KEY' });
  }

  try {
    const { priceId, successUrl, cancelUrl, customerEmail } = req.body;
    
    if (!priceId) {
      return res.status(400).json({ error: 'priceId mancante' });
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      mode: 'subscription',
      success_url: successUrl || `${req.headers.origin}/dashboard?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: cancelUrl || `${req.headers.origin}/pricing`,
      customer_email: customerEmail,
    });

    res.json({ url: session.url });
  } catch (error) {
    console.error('Stripe Checkout Error:', error);
    res.status(500).json({ error: error.message });
  }
});

const webhookHandler = async (req, res) => {
  if (!stripe || !process.env.STRIPE_WEBHOOK_SECRET) {
    return res.status(503).send('Stripe Webhook non configurato');
  }

  const sig = req.headers['stripe-signature'];
  let event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    console.error(`Webhook Error: ${err.message}`);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Gestione eventi
  switch (event.type) {
    case 'checkout.session.completed':
      const session = event.data.object;
      console.log('Pagamento completato per:', session.customer_email);
      // Qui aggiorneresti il database (es. Supabase) per attivare l'abbonamento
      break;
    case 'customer.subscription.deleted':
      const subscription = event.data.object;
      console.log('Abbonamento cancellato:', subscription.id);
      break;
    default:
      console.log(`Evento non gestito: ${event.type}`);
  }

  res.json({ received: true });
};

module.exports = { checkoutRouter, webhookHandler };