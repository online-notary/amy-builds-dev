import { NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const data = await req.json();

    // Basic validation
    const name = (data?.name ?? '').toString().trim();
    const email = (data?.email ?? '').toString().trim();
    const phone = (data?.phone ?? '').toString().trim();
    const subject = (data?.subject ?? '').toString().trim();
    const budget = (data?.budget ?? '').toString().trim();
    const message = (data?.message ?? '').toString().trim();

    if (!name || !email || !message) {
      return NextResponse.json(
        { ok: false, error: 'Missing required fields (name, email, message).' },
        { status: 400 }
      );
    }

    const html = `
      <div style="font-family:system-ui,-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;line-height:1.6">
        <h2 style="margin:0 0 12px">New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        ${phone ? `<p><strong>Phone:</strong> ${escapeHtml(phone)}</p>` : ''}
        ${
          subject
            ? `<p><strong>Subject:</strong> ${escapeHtml(subject)}</p>`
            : ''
        }
        ${budget ? `<p><strong>Budget:</strong> ${escapeHtml(budget)}</p>` : ''}
        <hr style="margin:16px 0;border:0;border-top:1px solid #eee" />
        <p style="white-space:pre-wrap">${escapeHtml(message)}</p>
      </div>
    `;

    const { data: sendResult, error } = await resend.emails.send({
      from: process.env.CONTACT_FROM!,
      to: [process.env.CONTACT_TO!],
      reply_to: email, // lets you reply directly to the sender
      subject: subject || `New message from ${name}`,
      html,
    });

    if (error) {
      return NextResponse.json(
        { ok: false, error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true, id: sendResult?.id });
  } catch (err: any) {
    return NextResponse.json(
      { ok: false, error: err?.message || 'Unexpected error' },
      { status: 500 }
    );
  }
}

// Simple HTML escaper to avoid injection in the email body
function escapeHtml(input: string) {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
