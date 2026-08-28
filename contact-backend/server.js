// server.js
// Simple Node.js + Express backend for the portfolio contact form.
// Receives form submissions and emails them to you using Nodemailer.

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
const rateLimit = require('express-rate-limit');

const app = express();
const PORT = process.env.PORT || 5000;

// ---------- Middleware ----------
app.use(express.json());

// Allow requests only from your frontend's origin(s).
// Add your deployed site URL here once it's live (e.g. "https://nidhi-portfolio.vercel.app").
const allowedOrigins = [
  'http://localhost:3000',
  'http://127.0.0.1:5500',   // VS Code Live Server default
  'http://localhost:5500',
  'http://localhost:5173',   // Vite dev server default
  process.env.FRONTEND_URL   // set this in .env once deployed
].filter(Boolean);

app.use(cors({
  origin: function (origin, callback) {
    // allow requests with no origin (e.g. Postman, curl, same-origin file serving)
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  }
}));

// Basic rate limiting to prevent spam/abuse of the contact endpoint.
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10,                  // limit each IP to 10 requests per window
  message: { success: false, message: 'Too many requests. Please try again later.' }
});

// ---------- Mail transporter ----------
// Works with Gmail (using an App Password) or any SMTP provider.
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: Number(process.env.SMTP_PORT) || 587,
  secure: false, // true for port 465, false for 587
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

// Verify transporter config on startup (logs a warning, doesn't crash the server)
transporter.verify((error) => {
  if (error) {
    console.warn('⚠️  Mail transporter not ready:', error.message);
    console.warn('   Check your .env SMTP_USER / SMTP_PASS values.');
  } else {
    console.log('✅ Mail transporter ready to send emails.');
  }
});

// ---------- Validation helper ----------
function validateContactPayload(body) {
  const errors = [];
  const { name, email, subject, message } = body;

  if (!name || typeof name !== 'string' || name.trim().length < 2) {
    errors.push('Please provide a valid name.');
  }
  if (!email || typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.push('Please provide a valid email address.');
  }
  if (!subject || typeof subject !== 'string' || subject.trim().length < 2) {
    errors.push('Please provide a subject.');
  }
  if (!message || typeof message !== 'string' || message.trim().length < 5) {
    errors.push('Please provide a message (at least 5 characters).');
  }
  return errors;
}

// simple HTML-escape to keep the notification email safe from injected markup
function escapeHtml(str = '') {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// ---------- Routes ----------
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.post('/api/contact', contactLimiter, async (req, res) => {
  const errors = validateContactPayload(req.body);
  if (errors.length) {
    return res.status(400).json({ success: false, message: errors.join(' ') });
  }

  const { name, email, subject, message } = req.body;

  const mailOptions = {
    from: `"Portfolio Contact Form" <${process.env.SMTP_USER}>`,
    to: process.env.TO_EMAIL || process.env.SMTP_USER,
    replyTo: email,
    subject: `New portfolio message: ${subject}`,
    text: `You received a new message from your portfolio contact form.

Name: ${name}
Email: ${email}
Subject: ${subject}

Message:
${message}`,
    html: `
      <div style="font-family:sans-serif; line-height:1.6;">
        <h2>New message from your portfolio</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(message).replace(/\n/g, '<br>')}</p>
      </div>
    `
  };

  try {
    await transporter.sendMail(mailOptions);

    // Optional: send an auto-reply confirmation to the sender
    if (process.env.SEND_AUTOREPLY === 'true') {
      await transporter.sendMail({
        from: `"Nidhi U Kulal" <${process.env.SMTP_USER}>`,
        to: email,
        subject: `Thanks for reaching out, ${name}!`,
        text: `Hi ${name},\n\nThanks for your message — I've received it and will get back to you within 1–2 business days.\n\nBest,\nNidhi`
      });
    }

    return res.status(200).json({ success: true, message: 'Message sent successfully.' });
  } catch (err) {
    console.error('Error sending email:', err);
    return res.status(500).json({ success: false, message: 'Failed to send message. Please try again later.' });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Contact form server running on http://localhost:${PORT}`);
});