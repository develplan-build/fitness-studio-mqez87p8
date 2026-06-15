const express = require('express');
const sgMail = require('@sendgrid/mail');

const router = express.Router();

if (process.env.SENDGRID_API_KEY) {
  sgMail.setApiKey(process.env.SENDGRID_API_KEY);
}

router.post('/send', async (req, res) => {
  if (!process.env.SENDGRID_API_KEY) {
    return res.status(503).json({ error: 'SendGrid non configurato: aggiungi SENDGRID_API_KEY' });
  }

  const { to, subject, html } = req.body;

  if (!to || !subject || !html) {
    return res.status(400).json({ error: 'Parametri mancanti: to, subject, html' });
  }

  const msg = {
    to,
    from: process.env.EMAIL_FROM || 'noreply@fitnessstudio.com',
    subject,
    html,
  };

  try {
    await sgMail.send(msg);
    res.json({ success: true, message: 'Email inviata con successo' });
  } catch (error) {
    console.error('SendGrid Error:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;