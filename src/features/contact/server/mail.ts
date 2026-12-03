import nodemailer from 'nodemailer';
import type { ContactMessage } from '../types';

/** Sends a contact notification over SMTP. Returns false when delivery is not configured. */
export async function sendContactNotification({
  name,
  email,
  subject,
  message,
  createdAt,
}: ContactMessage): Promise<boolean> {
  const host = (process.env.SMTP_HOST || process.env.MAIL_HOST)?.trim();
  const port = Number(process.env.SMTP_PORT || process.env.MAIL_PORT || 465);
  const user = (process.env.SMTP_USER || process.env.MAIL_USER)?.trim();
  const password = process.env.SMTP_PASSWORD || process.env.MAIL_PASSWORD;
  const from = process.env.SMTP_FROM?.trim() || process.env.MAIL_FROM?.trim() || user;
  const to = process.env.CONTACT_RECEIVER_EMAIL?.trim();

  if (!host || !user || !password || !from || !to) return false;
  if (![465, 587].includes(port)) throw new Error('MAIL_PORT must be 465 or 587.');

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass: password },
    connectionTimeout: 15000,
    greetingTimeout: 15000,
    socketTimeout: 20000,
  });

  await transporter.sendMail({
    from,
    to,
    replyTo: { name, address: email },
    subject: `Portfolio contact: ${subject}`,
    text: [
      `Name: ${name}`,
      `Email: ${email}`,
      `Subject: ${subject}`,
      `Submitted: ${createdAt}`,
      '',
      message,
    ].join('\n'),
  });
  return true;
}
