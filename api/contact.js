// Vercel / Node.js Serverless Contact Endpoint
// All secrets stay strictly server-side in environment variables:
// - RESEND_API_KEY
// - CONTACT_TO_EMAIL
// - CONTACT_FROM_EMAIL (optional; defaults to onboarding@resend.dev for initial testing)

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ delivered: false, error: 'Method not allowed' });
  }

  const { fullName, email, company, subject, message, honeypot } = req.body || {};

  if (honeypot && String(honeypot).trim().length > 0) {
    return res.status(400).json({ delivered: false, error: 'Spam detected' });
  }

  if (
    !fullName ||
    String(fullName).trim().length < 2 ||
    !email ||
    !EMAIL_REGEX.test(String(email).trim()) ||
    !subject ||
    String(subject).trim().length < 3 ||
    !message ||
    String(message).trim().length < 15
  ) {
    return res.status(400).json({
      delivered: false,
      error: 'Invalid or incomplete contact submission fields.',
    });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || 'balakrishnan206k@gmail.com';
  const fromEmail = process.env.CONTACT_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>';

  if (!apiKey || !toEmail) {
    return res.status(503).json({
      delivered: false,
      error:
        'Server email relay is not configured yet (missing RESEND_API_KEY or CONTACT_TO_EMAIL environment variables).',
    });
  }

  try {
    const safeName = escapeHtml(fullName.trim());
    const safeEmail = escapeHtml(email.trim());
    const safeCompany = escapeHtml((company || '').trim() || 'Not specified');
    const safeSubject = escapeHtml(subject.trim());
    const safeMessage = escapeHtml(message.trim()).replaceAll('\n', '<br />');

    const upstream = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email.trim(),
        subject: `[Portfolio] ${subject.trim()} — ${fullName.trim()}`,
        html: `
          <div style="font-family: system-ui, sans-serif; line-height: 1.6; color: #111827;">
            <h2>New Portfolio Inquiry</h2>
            <p><strong>Name:</strong> ${safeName}</p>
            <p><strong>Email:</strong> ${safeEmail}</p>
            <p><strong>Company:</strong> ${safeCompany}</p>
            <p><strong>Subject:</strong> ${safeSubject}</p>
            <hr />
            <p>${safeMessage}</p>
          </div>
        `,
      }),
    });

    if (!upstream.ok) {
      const details = await upstream.text();
      return res.status(502).json({
        delivered: false,
        error: `Email provider rejected request (${upstream.status}). ${details}`,
      });
    }

    const result = await upstream.json();
    return res.status(200).json({ delivered: true, id: result.id || null });
  } catch (err) {
    return res.status(500).json({
      delivered: false,
      error: err.message || 'Internal error relaying contact email.',
    });
  }
}
