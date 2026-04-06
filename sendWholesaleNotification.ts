import { createClientFromRequest } from 'npm:@base44/sdk@0.8.6';

function escapeHtml(input: string): string {
  return String(input)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

async function sendViaGmail(base44: any, to: string, subject: string, htmlBody: string) {
  const accessToken = await base44.asServiceRole.connectors.getAccessToken('gmail');
  const emailMessage =
    `To: ${to}\r\n` +
    `From: I Got Piercings <rikardoxbusiness@gmail.com>\r\n` +
    `Subject: ${subject}\r\n` +
    `Content-Type: text/html; charset=utf-8\r\n\r\n` +
    htmlBody;
  const utf8Bytes = new TextEncoder().encode(emailMessage);
  const base64 = btoa(String.fromCharCode(...utf8Bytes))
    .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const response = await fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages/send', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ raw: base64 }),
  });
  if (!response.ok) throw new Error(`Gmail API error: ${await response.text()}`);
}

Deno.serve(async (req) => {
  try {
    if (req.method !== 'POST') {
      return Response.json({ error: 'Method Not Allowed' }, { status: 405 });
    }

    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me().catch(() => null);

    if (!user?.email) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const {
      full_name, company_name, email, phone,
      street_address, postal_code, city, country,
      vat_id, business_description,
    } = body;

    // Validate required fields
    if (!full_name || !company_name || !email || !phone || !vat_id) {
      return Response.json({ error: 'Missing required fields' }, { status: 400 });
    }
    if (!isValidEmail(email)) {
      return Response.json({ error: 'Invalid email format' }, { status: 400 });
    }

    // Email must match authenticated user — prevents submitting on behalf of others
    if (email.toLowerCase() !== user.email.toLowerCase()) {
      return Response.json({ error: 'Email must match your account email' }, { status: 403 });
    }

    // Rate limiting — one request per account
    const allRequests = await base44.asServiceRole.entities.WholesaleRequest.list();
    const existing = allRequests.find((r: any) => r.email?.toLowerCase() === user.email.toLowerCase());
    if (existing) {
      return Response.json({ error: 'A request from this account already exists' }, { status: 429 });
    }

    // Save to database
    await base44.asServiceRole.entities.WholesaleRequest.create({
      full_name, company_name, email, phone,
      street_address, postal_code, city, country,
      vat_id, business_description,
    });

    // Send email via Gmail API
    const fields = [
      ['Company Name',        company_name],
      ['Contact Person',      full_name],
      ['Email',               email],
      ['Phone',               phone],
      ['VAT ID',              vat_id],
      ['Address',             `${street_address}, ${postal_code} ${city}, ${country}`],
      ['Business Description', business_description],
    ];

    const fieldsHtml = fields.map(([label, value]) => `
      <div style="margin-bottom:16px;padding:12px 15px;background:#f9f9f9;border-left:4px solid #D4AF37;border-radius:4px">
        <div style="color:#D4AF37;font-weight:600;font-size:11px;text-transform:uppercase;letter-spacing:1px">${label}</div>
        <div style="color:#333;font-size:15px;margin-top:4px">${escapeHtml(String(value || '—'))}</div>
      </div>
    `).join('');

    await sendViaGmail(
      base44,
      'rikardoxbusiness@gmail.com',
      `New Wholesale Registration: ${escapeHtml(company_name)}`,
      `<!DOCTYPE html>
      <html>
      <body style="margin:0;padding:0;background:#f9f9f9;font-family:Arial,sans-serif">
        <div style="max-width:600px;margin:40px auto;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 4px 20px rgba(0,0,0,0.1)">
          <div style="background:linear-gradient(135deg,#D4AF37 0%,#F4E4A4 50%,#D4AF37 100%);padding:30px 20px;text-align:center">
            <h1 style="margin:0;color:#000;font-size:24px;font-weight:400">🏢 New Wholesale Registration</h1>
          </div>
          <div style="padding:30px">
            <p style="color:#666;margin-bottom:25px">A new wholesale registration request has been submitted:</p>
            ${fieldsHtml}
            <p style="margin-top:30px;padding:20px;background:#fff9e6;border-radius:8px;border:1px solid #D4AF37">
              <strong style="color:#D4AF37">Action Required:</strong> Please review this request in the admin panel.
            </p>
          </div>
          <div style="background:#f9f9f9;padding:20px;text-align:center;color:#666;font-size:13px">
            I Got Piercings GmbH · Große Straße 85 · 24937 Flensburg · Germany
          </div>
        </div>
      </body>
      </html>`
    );

    return Response.json({ success: true });

  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error);
    console.error('sendWholesaleNotification error:', message);
    return Response.json({ error: message }, { status: 500 });
  }
});
