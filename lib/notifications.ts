import { generateOrderAcceptancePdfBuffer, type OrderRecordForPdf } from './pdfGenerator';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://ipmchillies.com';
const EXPORTER_PUBLIC_EMAIL = process.env.EXPORTER_PUBLIC_EMAIL || 'Abhinav.spices@ipmchillies.com';
const EXPORTER_ALERT_EMAIL = process.env.EXPORTER_EMAIL || 'abhinavchandra.lakavath@gmail.com';
const EXPORTER_PHONE = process.env.TWILIO_TO_NUMBER || '+919866353270';

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

async function sendResendEmail(payload: {
  to: string[];
  subject: string;
  html: string;
  attachments?: { filename: string; content: string }[];
}) {
  const resendApiKey = process.env.RESEND_API_KEY;
  if (!resendApiKey) {
    console.log('[Resend skipped - RESEND_API_KEY not set]', payload.subject, '->', payload.to.join(', '));
    return { sent: false, reason: 'missing_api_key' };
  }

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: `ABHI GLOBAL EXPORTS <quotes@ipmchillies.com>`,
        reply_to: EXPORTER_PUBLIC_EMAIL,
        to: payload.to,
        subject: payload.subject,
        html: payload.html,
        ...(payload.attachments ? { attachments: payload.attachments } : {}),
      }),
    });

    const data = await res.json();
    return { sent: res.ok, status: res.status, data };
  } catch (err) {
    console.error('Resend API error:', err);
    return { sent: false, reason: 'network_error' };
  }
}

export async function dispatchNewBookingEmails(order: OrderRecordForPdf) {
  const isSample = order.order_type === 'SAMPLE_1KG';
  const itemsHtml = order.items
    .map(
      (i) =>
        `<li><strong>${i.name}</strong>${i.form ? ` (${i.form.toUpperCase()})` : ''} — ${
          isSample ? '1.0 KG Quality Sample' : `${i.quantityMt || 10} MT`
        }</li>`
    )
    .join('');

  const itemsTextSummary = order.items
    .map((i) => `${i.name}${i.form ? ` (${i.form})` : ''} ${isSample ? '1kg' : `${i.quantityMt || 10}MT`}`)
    .join(', ');

  const cleanPhoneHref = order.buyer_phone.replace(/[^+\d]/g, '');
  const waNumber = cleanPhoneHref.replace(/^\+/, '');
  const waReplyUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(
    `Hello ${order.buyer_name}, thank you for your booking (${order.order_code}) with ABHI GLOBAL EXPORTS. Let's confirm your shipment details.`
  )}`;

  // Email #1: Customer Confirmation
  const customerHtml = `
    <div style="font-family: Arial, sans-serif; max-width: 620px; margin: 0 auto; border: 1px solid #e5e7eb; border-radius: 12px; overflow: hidden;">
      <div style="background-color: #B71C1C; color: #ffffff; padding: 24px; text-align: center;">
        <h1 style="margin: 0; font-size: 20px; letter-spacing: 0.5px;">ABHI GLOBAL EXPORTS</h1>
        <p style="margin: 6px 0 0 0; font-size: 12px; color: #FFC107; font-weight: bold;">Booking Request Received • ${order.order_code}</p>
      </div>
      <div style="padding: 24px; color: #111827; font-size: 14px; line-height: 1.6;">
        <p>Dear <strong>${order.buyer_name}</strong> (${order.company_name}),</p>
        <p><strong>Booking Request Received — Our Export Director will call &amp; confirm shortly.</strong></p>
        <p>No online payment is required at this stage. Our Telangana &amp; Guntur export desk is reviewing your requested specifications and freight schedule.</p>
        <div style="background-color: #f9fafb; border: 1px solid #e5e7eb; border-radius: 8px; padding: 16px; margin: 18px 0;">
          <p style="margin: 0 0 8px 0; font-weight: bold; color: #B71C1C;">Booking Reference: ${order.order_code}</p>
          <ul style="margin: 0; padding-left: 18px;">${itemsHtml}</ul>
          <p style="margin: 10px 0 0 0; font-size: 13px;"><strong>Destination:</strong> ${order.destination_port}, ${order.country} &bull; <strong>Packaging:</strong> ${order.packaging} &bull; <strong>Incoterm:</strong> ${order.incoterm}</p>
        </div>
        <p>Need urgent assistance? Call or WhatsApp Lalu Lakavath directly at <strong>+91 9866353270</strong> or email <a href="mailto:${EXPORTER_PUBLIC_EMAIL}">${EXPORTER_PUBLIC_EMAIL}</a>.</p>
      </div>
      <div style="background-color: #111827; color: #9ca3af; padding: 14px; text-align: center; font-size: 11px;">
        ABHI GLOBAL EXPORTS &bull; Abhinav Spices Kothagudem, Telangana, India &bull; ${SITE_URL}
      </div>
    </div>
  `;

  // Email #2: Exporter Alert (with Call Customer, WhatsApp, Admin Portal CTAs)
  const exporterRecipients = Array.from(new Set([EXPORTER_PUBLIC_EMAIL, EXPORTER_ALERT_EMAIL]));
  const exporterHtml = `
    <div style="font-family: Arial, sans-serif; max-width: 640px; margin: 0 auto; border: 1px solid #e5e7eb; border-radius: 12px; overflow: hidden;">
      <div style="background-color: #B71C1C; color: #ffffff; padding: 22px; text-align: center;">
        <h1 style="margin: 0; font-size: 20px;">NEW ${isSample ? '1KG SAMPLE' : 'BULK ORDER'} BOOKING</h1>
        <p style="margin: 6px 0 0 0; font-size: 13px; color: #FFC107; font-weight: bold;">${order.order_code} &bull; ${order.company_name} (${order.country})</p>
      </div>
      <div style="padding: 24px; color: #111827; font-size: 14px; line-height: 1.6;">
        <div style="text-align: center; margin-bottom: 22px;">
          <a href="tel:${cleanPhoneHref}" style="display: inline-block; background-color: #059669; color: #ffffff; font-weight: bold; text-decoration: none; padding: 13px 22px; border-radius: 10px; margin: 4px; font-size: 14px;">Call Customer: ${order.buyer_phone}</a>
          <a href="${waReplyUrl}" style="display: inline-block; background-color: #25D366; color: #ffffff; font-weight: bold; text-decoration: none; padding: 13px 20px; border-radius: 10px; margin: 4px; font-size: 14px;">WhatsApp Buyer</a>
          <a href="${SITE_URL}/admin" style="display: inline-block; background-color: #111827; color: #FFC107; font-weight: bold; text-decoration: none; padding: 13px 20px; border-radius: 10px; margin: 4px; font-size: 14px;">Open in Admin Portal (/admin)</a>
        </div>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 16px;">
          <tr><td style="padding: 6px; font-weight: bold; width: 35%;">Buyer Name:</td><td style="padding: 6px;">${order.buyer_name}</td></tr>
          <tr><td style="padding: 6px; font-weight: bold;">Company:</td><td style="padding: 6px;">${order.company_name}</td></tr>
          <tr><td style="padding: 6px; font-weight: bold;">Email:</td><td style="padding: 6px;"><a href="mailto:${order.buyer_email}">${order.buyer_email}</a></td></tr>
          <tr><td style="padding: 6px; font-weight: bold;">Phone / WhatsApp:</td><td style="padding: 6px;">${order.buyer_phone}</td></tr>
          <tr><td style="padding: 6px; font-weight: bold;">Destination:</td><td style="padding: 6px;">${order.destination_port}, ${order.country}</td></tr>
          <tr><td style="padding: 6px; font-weight: bold;">Packing / Incoterm:</td><td style="padding: 6px;">${order.packaging} / ${order.incoterm}</td></tr>
        </table>
        <div style="background-color: #f9fafb; border-radius: 8px; padding: 14px;">
          <strong style="color: #B71C1C;">Requested Items:</strong>
          <ul style="margin: 8px 0 0 0; padding-left: 18px;">${itemsHtml}</ul>
        </div>
        ${order.notes ? `<p style="margin-top: 14px; background: #fef2f2; border-left: 4px solid #B71C1C; padding: 10px;"><strong>Buyer Notes:</strong> ${order.notes}</p>` : ''}
      </div>
    </div>
  `;

  const [customerRes, exporterRes] = await Promise.all([
    sendResendEmail({
      to: [order.buyer_email],
      subject: `Booking Request Received [${order.order_code}] - ABHI GLOBAL EXPORTS`,
      html: customerHtml,
    }),
    sendResendEmail({
      to: exporterRecipients,
      subject: `NEW BOOKING [${order.order_code}]: ${itemsTextSummary} - ${order.company_name}`,
      html: exporterHtml,
    }),
  ]);

  return { customerRes, exporterRes };
}

export async function triggerTwilioCallAlert(order: OrderRecordForPdf) {
  const sid = process.env.TWILIO_ACCOUNT_SID;
  const token = process.env.TWILIO_AUTH_TOKEN;
  const from = process.env.TWILIO_FROM_NUMBER;
  const to = EXPORTER_PHONE;

  if (!sid || !token || !from) {
    return { triggered: false, reason: 'twilio_not_configured' };
  }

  const totalMt = order.items.reduce((sum, i) => sum + (Number(i.quantityMt) || 0), 0);
  const firstVariety = order.items[0]?.name || 'Red Chilli';
  const cleanBuyerPhone = order.buyer_phone.replace(/[^+\d]/g, '');

  const spokenText =
    order.order_type === 'SAMPLE_1KG'
      ? `Alert from Abhi Global Exports. New 1 kilogram quality sample booking from ${order.company_name} in ${order.country} for ${firstVariety}.`
      : `Alert from Abhi Global Exports. New bulk chilli order from ${order.company_name} in ${order.country} for ${totalMt} metric tons of ${firstVariety}.`;

  const twiml = `<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Say voice="alice">${escapeXml(spokenText)} Check your email or admin portal for details.</Say>
  ${
    cleanBuyerPhone
      ? `<Gather numDigits="1" timeout="6"><Say voice="alice">Press 1 now to dial the customer directly.</Say></Gather><Dial>${escapeXml(
          cleanBuyerPhone
        )}</Dial>`
      : ''
  }
</Response>`;

  try {
    const auth = Buffer.from(`${sid}:${token}`).toString('base64');
    const params = new URLSearchParams({
      To: to,
      From: from,
      Twiml: twiml,
    });

    const callRes = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${sid}/Calls.json`, {
      method: 'POST',
      headers: {
        Authorization: `Basic ${auth}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: params.toString(),
    });

    return { triggered: callRes.ok, status: callRes.status };
  } catch (err) {
    console.error('Twilio call alert failed cleanly:', err);
    return { triggered: false, reason: 'twilio_request_failed' };
  }
}

export async function dispatchAdminDecisionEmail(
  order: OrderRecordForPdf,
  decision: 'ACCEPTED' | 'DECLINED'
) {
  if (decision === 'ACCEPTED') {
    const pdfBytes = await generateOrderAcceptancePdfBuffer(order);
    const pdfBase64 = Buffer.from(pdfBytes).toString('base64');

    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 620px; margin: 0 auto; border: 1px solid #e5e7eb; border-radius: 12px; overflow: hidden;">
        <div style="background-color: #B71C1C; color: #ffffff; padding: 24px; text-align: center;">
          <h1 style="margin: 0; font-size: 20px;">ORDER ACCEPTED &amp; CONFIRMED</h1>
          <p style="margin: 6px 0 0 0; font-size: 12px; color: #FFC107; font-weight: bold;">${order.order_code} &bull; ABHI GLOBAL EXPORTS</p>
        </div>
        <div style="padding: 24px; color: #111827; font-size: 14px; line-height: 1.6;">
          <p>Dear <strong>${order.buyer_name}</strong> (${order.company_name}),</p>
          <p>We are pleased to confirm your booking request <strong>${order.order_code}</strong> for dispatch to <strong>${order.destination_port}, ${order.country}</strong>.</p>
          <p>Attached to this email is your official <strong>Order Acceptance &amp; Proforma Summary PDF</strong>.</p>
          ${
            order.admin_notes
              ? `<div style="background-color: #ecfdf5; border-left: 4px solid #059669; padding: 12px; margin: 16px 0;"><strong>Exporter Note:</strong><br/>${order.admin_notes}</div>`
              : ''
          }
          <p>Our Export Director Lalu Lakavath (+91 9866353270) will coordinate loading schedule, COA testing, and documentation directly with you.</p>
        </div>
      </div>
    `;

    return sendResendEmail({
      to: [order.buyer_email],
      subject: `Order Accepted [${order.order_code}] - Proforma Summary Attached`,
      html,
      attachments: [
        {
          filename: `ABHI-Proforma-${order.order_code}.pdf`,
          content: pdfBase64,
        },
      ],
    });
  }

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 620px; margin: 0 auto; border: 1px solid #e5e7eb; border-radius: 12px; overflow: hidden;">
      <div style="background-color: #111827; color: #ffffff; padding: 24px; text-align: center;">
        <h1 style="margin: 0; font-size: 20px;">UPDATE ON YOUR BOOKING REQUEST</h1>
        <p style="margin: 6px 0 0 0; font-size: 12px; color: #FFC107;">${order.order_code} &bull; ABHI GLOBAL EXPORTS</p>
      </div>
      <div style="padding: 24px; color: #111827; font-size: 14px; line-height: 1.6;">
        <p>Dear <strong>${order.buyer_name}</strong> (${order.company_name}),</p>
        <p>Thank you for your inquiry (${order.order_code}). At this moment, we need to adjust or reschedule this request before confirming allocation.</p>
        ${
          order.admin_notes
            ? `<div style="background-color: #fef2f2; border-left: 4px solid #B71C1C; padding: 12px; margin: 16px 0;"><strong>Message from Export Desk:</strong><br/>${order.admin_notes}</div>`
            : ''
        }
        <p>Please reply to this email or WhatsApp/Call Lalu Lakavath at <strong>+91 9866353270</strong> so we can propose alternative crop lots or revised terms.</p>
      </div>
    </div>
  `;

  return sendResendEmail({
    to: [order.buyer_email],
    subject: `Booking Update & Revision Request [${order.order_code}] - ABHI GLOBAL EXPORTS`,
    html,
  });
}
