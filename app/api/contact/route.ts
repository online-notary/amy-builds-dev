import { NextResponse } from 'next/server';
import { Resend } from 'resend';

export const runtime = 'nodejs'; // avoid edge evaluating at build

export async function POST(req: Request) {
  try {
    const key = process.env.RESEND_API_KEY;
    if (!key) {
      return NextResponse.json(
        { ok: false, error: 'RESEND_API_KEY is not set' },
        { status: 500 }
      );
    }
    const resend = new Resend(key);

    const {
      name = '',
      email = '',
      phone = '',
      subject = '',
      budget = '',
      message = '',
    } = await req.json();

    if (!name.trim() || !email.trim() || !message.trim()) {
      return NextResponse.json(
        { ok: false, error: 'Missing required fields (name, email, message).' },
        { status: 400 }
      );
    }

    const html = `
      <div style="font-family:ui-sans-serif,system-ui,Segoe UI,Roboto,Helvetica,Arial">
        <h2>New Contact Form Submission</h2>
        <p><b>Name:</b> ${escapeHtml(name)}</p>
        <p><b>Email:</b> ${escapeHtml(email)}</p>
        ${phone ? `<p><b>Phone:</b> ${escapeHtml(phone)}</p>` : ''}
        ${subject ? `<p><b>Subject:</b> ${escapeHtml(subject)}</p>` : ''}
        ${budget ? `<p><b>Budget:</b> ${escapeHtml(budget)}</p>` : ''}
        <hr/>
        <pre style="white-space:pre-wrap;font:inherit">${escapeHtml(
          message
        )}</pre>
      </div>
    `;

    const { data, error } = await resend.emails.send({
      from: process.env.CONTACT_FROM!,
      to: [process.env.CONTACT_TO!],
      replyTo: email, // ✅ correct key
      subject: subject || `New message from ${name}`,
      html,
    });

    if (error)
      return NextResponse.json(
        { ok: false, error: error.message },
        { status: 500 }
      );
    return NextResponse.json({ ok: true, id: data?.id });
  } catch (err: any) {
    return NextResponse.json(
      { ok: false, error: err?.message || 'Unexpected error' },
      { status: 500 }
    );
  }
}

function escapeHtml(s: string) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
