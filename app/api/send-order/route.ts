import { Resend } from 'resend';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { items, total, customerDetails, method } = await req.json();

    if (!items || items.length === 0) {
      return NextResponse.json({ error: 'Cart is empty' }, { status: 400 });
    }

    if (!customerDetails?.name || !customerDetails?.contact) {
      return NextResponse.json({ error: 'Missing customer details' }, { status: 400 });
    }

    const orderListHtml = items.map((item: any) => 
      `<li>${item.quantity}x ${item.name} - £${(item.price * item.quantity).toFixed(2)}</li>`
    ).join('');

    const htmlContent = `
      <h1>New Order from Coffee Shack Stirchley</h1>
      <p><strong>Customer Name:</strong> ${customerDetails.name}</p>
      <p><strong>Contact (${method}):</strong> ${customerDetails.contact}</p>
      ${customerDetails.notes ? `<p><strong>Notes:</strong> ${customerDetails.notes}</p>` : ''}
      <h2>Order Details</h2>
      <ul>
        ${orderListHtml}
      </ul>
      <h3>Total: £${total.toFixed(2)}</h3>
    `;

    const data = await resend.emails.send({
      from: 'Coffee Shack Orders <onboarding@resend.dev>',
      to: ['haadipay@gmail.com'],
      subject: `New Order - £${total.toFixed(2)} from ${customerDetails.name}`,
      html: htmlContent,
    });

    return NextResponse.json({ success: true, data });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
