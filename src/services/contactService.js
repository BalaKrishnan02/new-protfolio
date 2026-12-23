import { PROFILE } from '../data/profile';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(fields) {
  const errors = {};

  const fullName = fields.fullName.trim();
  const email = fields.email.trim();
  const subject = fields.subject.trim();
  const message = fields.message.trim();

  if (fullName.length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  if (!email) {
    errors.email = 'Email address is required.';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Please provide a valid email address.';
  }

  if (subject.length < 3) {
    errors.subject = 'Please add a clear subject (at least 3 characters).';
  }

  if (message.length < 15) {
    errors.message = 'Message should be at least 15 characters so I can respond properly.';
  }

  return errors;
}

export function getConfiguredContactChannel() {
  const env = import.meta.env;
  const emailJsService = (env.VITE_EMAILJS_SERVICE_ID || '').trim();
  const emailJsTemplate = (env.VITE_EMAILJS_TEMPLATE_ID || '').trim();
  const emailJsPublicKey = (env.VITE_EMAILJS_PUBLIC_KEY || '').trim();
  const formspreeEndpoint = (env.VITE_FORMSPREE_ENDPOINT || '').trim();
  const apiUrl = (env.VITE_CONTACT_API_URL || '').trim();

  if (formspreeEndpoint) {
    return { provider: 'formspree', endpoint: formspreeEndpoint };
  }
  if (emailJsService && emailJsTemplate && emailJsPublicKey) {
    return {
      provider: 'emailjs',
      serviceId: emailJsService,
      templateId: emailJsTemplate,
      publicKey: emailJsPublicKey,
    };
  }
  if (apiUrl) {
    return { provider: 'backend', endpoint: apiUrl };
  }
  if (PROFILE.links.email) {
    return {
      provider: 'formsubmit',
      endpoint: `https://formsubmit.co/ajax/${encodeURIComponent(PROFILE.links.email)}`,
      recipient: PROFILE.links.email,
    };
  }
  return null;
}

export async function submitContactMessage(payload) {
  // Honeypot spam trap: bots filling hidden input are rejected
  if (payload.honeypot && payload.honeypot.trim().length > 0) {
    throw new Error('Spam check failed. Please refresh and submit again.');
  }

  // Elapsed-time spam guard (< 1.5s from component mount)
  if (typeof payload.elapsedMs === 'number' && payload.elapsedMs < 1500) {
    throw new Error('Submission was sent too quickly. Please review your message and retry.');
  }

  const channel = getConfiguredContactChannel();
  if (!channel) {
    throw new Error(
      'No email service is configured yet. Configure VITE_CONTACT_API_URL (with RESEND_API_KEY on server), VITE_FORMSPREE_ENDPOINT, or VITE_EMAILJS_* variables in .env.'
    );
  }

  const sanitizedBody = {
    fullName: payload.fullName.trim(),
    email: payload.email.trim(),
    company: payload.company.trim(),
    subject: payload.subject.trim(),
    message: payload.message.trim(),
    honeypot: payload.honeypot || '',
  };

  if (channel.provider === 'formspree') {
    const res = await fetch(channel.endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name: sanitizedBody.fullName,
        email: sanitizedBody.email,
        company: sanitizedBody.company || 'Not provided',
        subject: sanitizedBody.subject,
        message: sanitizedBody.message,
        _gotcha: sanitizedBody.honeypot,
      }),
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.error || 'Formspree could not accept the message. Please try again.');
    }
    return { provider: 'Formspree', confirmed: true };
  }

  if (channel.provider === 'emailjs') {
    const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        service_id: channel.serviceId,
        template_id: channel.templateId,
        user_id: channel.publicKey,
        template_params: {
          from_name: sanitizedBody.fullName,
          reply_to: sanitizedBody.email,
          company: sanitizedBody.company || 'Not specified',
          subject: sanitizedBody.subject,
          message: sanitizedBody.message,
        },
      }),
    });

    if (!res.ok) {
      const errorText = await res.text().catch(() => '');
      throw new Error(errorText || 'EmailJS delivery failed. Please check service configuration.');
    }
    return { provider: 'EmailJS', confirmed: true };
  }

  if (channel.provider === 'formsubmit') {
    const res = await fetch(channel.endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name: sanitizedBody.fullName,
        email: sanitizedBody.email,
        company: sanitizedBody.company || 'Not specified',
        subject: sanitizedBody.subject,
        message: sanitizedBody.message,
        _subject: `[Portfolio] ${sanitizedBody.subject} — ${sanitizedBody.fullName}`,
        _replyto: sanitizedBody.email,
        _template: 'table',
        _captcha: 'false',
        _honey: sanitizedBody.honeypot,
      }),
    });

    const data = await res.json().catch(() => ({}));
    const confirmed = res.ok && (data.success === true || data.success === 'true');

    if (!confirmed) {
      const msg = String(data.message || '');
      if (msg.toLowerCase().includes('activat')) {
        throw new Error(
          `One-time activation needed: FormSubmit sent an activation link to ${channel.recipient}. Open that email, click "Activate Form", and submit again.`
        );
      }
      throw new Error(
        msg || 'FormSubmit could not confirm email delivery. Please verify and try again.'
      );
    }

    return { provider: `FormSubmit (${channel.recipient})`, confirmed: true };
  }

  // Secure Backend / Serverless Function (/api/contact)
  const res = await fetch(channel.endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(sanitizedBody),
  });

  const contentType = res.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    throw new Error(
      'Backend contact endpoint is unavailable on this static preview. Deploy with serverless /api/contact or configure Formspree/EmailJS in .env.'
    );
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.delivered) {
    throw new Error(data.error || 'Server could not deliver your message. Please verify configuration.');
  }

  return { provider: 'Backend Mail Relay', confirmed: true };
}
