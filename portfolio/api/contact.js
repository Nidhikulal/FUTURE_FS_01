// api/contact.js
// Vercel Serverless Function — handles POST requests from the contact form
// and sends the message via Resend's HTTP API.

function validateContactPayload(body) {
  const errors = [];
  const { name, email, subject, message } = body || {};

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

function escapeHtml(str = '') {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method not allowed.' });
  }

  const errors = validateContactPayload(req.body);
  if (errors.length) {
    return res.status(400).json({ success: false, message: errors.join(' ') });
  }

  const { name, email, subject, message } = req.body;

  try {
    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: 'Portfolio Contact Form <onboarding@resend.dev>',
        to: [process.env.TO_EMAIL],
        reply_to: email,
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
      })
    });

    if (!resendRes.ok) {
      const errText = await resendRes.text().catch(() => '');
      console.error('Resend API error:', resendRes.status, errText);
      return res.status(500).json({ success: false, message: 'Failed to send message. Please try again later.' });
    }

    return res.status(200).json({ success: true, message: 'Message sent successfully.' });
  } catch (err) {
    console.error('Error sending email:', err.message);
    return res.status(500).json({ success: false, message: 'Failed to send message. Please try again later.' });
  }
}