export type EmailProvider = 'resend' | 'brevo';

export type EmailPayload = {
  to: string;
  subject: string;
  html: string;
  text: string;
  preheader?: string;
};

export async function sendEmail(payload: EmailPayload) {
  const provider = (process.env.EMAIL_PROVIDER as EmailProvider) ?? 'resend';

  if (provider === 'resend') {
    const key = process.env.RESEND_API_KEY;
    if (!key) throw new Error('Missing Resend API key');

    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: `${process.env.SENDER_NAME ?? 'Mariano Viloria'} <${process.env.SENDER_EMAIL ?? 'hello@yourdomain.com'}>`,
        to: payload.to,
        subject: payload.subject,
        html: payload.html,
        text: payload.text,
        headers: payload.preheader ? { 'X-Preheader': payload.preheader } : undefined
      })
    });

    if (!response.ok) {
      const message = await response.text();
      throw new Error(`Resend error: ${message}`);
    }

    return response.json();
  }

  if (provider === 'brevo') {
    const key = process.env.BREVO_API_KEY;
    if (!key) throw new Error('Missing Brevo API key');

    const response = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        'api-key': key,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        sender: {
          name: process.env.SENDER_NAME ?? 'Mariano Viloria',
          email: process.env.SENDER_EMAIL ?? 'hello@yourdomain.com'
        },
        to: [{ email: payload.to }],
        subject: payload.subject,
        htmlContent: payload.html,
        textContent: payload.text,
        headers: payload.preheader ? { 'X-Preheader': payload.preheader } : undefined
      })
    });

    if (!response.ok) {
      const message = await response.text();
      throw new Error(`Brevo error: ${message}`);
    }

    return response.json();
  }

  throw new Error(`Unsupported email provider: ${provider}`);
}
