import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const { name, email, message } = await request.json();

    // Here you would integrate with NodeMailer, SendGrid, Resend, etc.
    // For now, we simulate a successful email dispatch to the admin.
    console.log(`Sending support email to admin from: ${name} <${email}>`);
    console.log(`Message: ${message}`);

    // Simulated network delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    return NextResponse.json({ success: true, message: 'Support request sent successfully to admin.' }, { status: 200 });
  } catch (error) {
    console.error('Support API Error:', error);
    return NextResponse.json({ success: false, message: 'Failed to send support request.' }, { status: 500 });
  }
}
