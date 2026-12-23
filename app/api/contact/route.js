import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email, message } = body;

    // Validate fields
    if (!name || !email || !message) {
      return NextResponse.json(
        { message: 'All fields (Name, Email, Message) are required.' },
        { status: 400 }
      );
    }

    // Basic email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { message: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    const rawReceiver = process.env.CONTACT_RECEIVER_EMAIL || 'gilbertirumva25@gmail.com';
    const receiverEmail = rawReceiver.trim().toLowerCase();
    const fromEmail = process.env.RESEND_FROM_EMAIL || 'onboarding@resend.dev';

    if (!resendApiKey) {
      if (process.env.NODE_ENV === 'production') {
        console.error('RESEND_API_KEY is not configured in production.');
        return NextResponse.json(
          { message: 'Contact service is unavailable. Please use the direct contact details on this site.' },
          { status: 503 }
        );
      }

      console.warn('RESEND_API_KEY is not configured. Simulating successful submission.');
      return NextResponse.json({
        success: true,
        message: 'Message received! (Demo mode: configure RESEND_API_KEY on Vercel for live delivery)',
      });
    }

    // Call Resend REST API directly for zero dependency overhead
    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: `Portfolio Contact <${fromEmail}>`,
        to: [receiverEmail],
        reply_to: email,
        subject: `New Portfolio Message from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
        html: `
          <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 12px; background-color: #ffffff;">
            <h2 style="color: #0f172a; margin-top: 0; font-size: 20px;">New Portfolio Inquiry</h2>
            <div style="margin-bottom: 16px; padding: 12px; background-color: #f8fafc; border-radius: 8px;">
              <p style="margin: 4px 0; color: #475569;"><strong>Sender:</strong> ${escapeHtml(name)}</p>
              <p style="margin: 4px 0; color: #475569;"><strong>Email:</strong> <a href="mailto:${escapeHtml(email)}" style="color: #6366f1;">${escapeHtml(email)}</a></p>
            </div>
            <p style="color: #334155; font-size: 15px; line-height: 1.6; white-space: pre-wrap;">${escapeHtml(message)}</p>
            <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 24px 0;" />
            <p style="color: #94a3b8; font-size: 12px; margin: 0;">Sent directly from your Gilbert Irumva Portfolio contact form.</p>
          </div>
        `,
      }),
    });

    const resendData = await resendResponse.json();

    if (!resendResponse.ok) {
      console.error('Resend API error:', resendData);
      return NextResponse.json(
        { message: resendData.message || 'Failed to send message via email provider.' },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Thank you! Your message has been sent successfully. I will get back to you shortly.',
    });
  } catch (error) {
    console.error('Contact route error:', error);
    return NextResponse.json(
      { message: 'An unexpected error occurred while sending your message. Please try again.' },
      { status: 500 }
    );
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
