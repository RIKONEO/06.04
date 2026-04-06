import { createClientFromRequest } from 'npm:@base44/sdk@0.8.6';

// Ta funkcja jest wywoływana przez scheduler (np. co 15 minut)
// NIE przez frontend — brak parametrów od usera, brak możliwości nadużycia

Deno.serve(async (_req: Request): Promise<Response> => {
  try {
    const base44 = createClient(); // service role, nie z requesta

    // Pobierz wszystkich userów bez wysłanego welcome emaila
    const users = await base44.asServiceRole.entities.User.filter({
      welcome_email_sent: false
    });

    if (!users || users.length === 0) {
      return Response.json({ success: true, sent: 0, message: 'No pending users' });
    }

    const results: { userId: string; status: string; email?: string; reason?: string }[] = [];

    for (const user of users) {
      try {
        const user_email: string = user.email;
        const user_name: string = user.full_name?.split(' ')[0] || 'there';

        // Dodatkowe zabezpieczenie — pomiń jeśli brak emaila
        if (!user_email) {
          results.push({ userId: user.id, status: 'skipped', reason: 'no email' });
          continue;
        }

        const emailBody = buildWelcomeEmail(user_name);

        await base44.asServiceRole.integrations.Core.SendEmail({
          from_name: 'I Got Piercings',
          to: user_email,
          subject: 'Welcome to the I Got Piercings Family! 🎉',
          body: emailBody
        });

        // Oznacz jako wysłane — nawet jeśli scheduler odpali się ponownie, nie wyśle drugi raz
        await base44.asServiceRole.entities.User.update(user.id, {
          welcome_email_sent: true,
          welcome_email_sent_date: new Date().toISOString()
        });

        results.push({ userId: user.id, status: 'sent', email: user_email });

      } catch (userError: unknown) {
        // Nie przerywaj pętli — jeden błąd nie blokuje pozostałych
        const message = userError instanceof Error ? userError.message : String(userError);
        console.error(`Failed for user ${user.id}:`, message);
        results.push({ userId: user.id, status: 'error', reason: message });
      }
    }

    const sent = results.filter(r => r.status === 'sent').length;
    const errors = results.filter(r => r.status === 'error').length;

    console.log(`Welcome emails job done: ${sent} sent, ${errors} errors`);

    return Response.json({ success: true, sent, errors, results });

  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error);
    console.error('Welcome email job failed:', message);
    return Response.json({ error: message }, { status: 500 });
  }
});

function buildWelcomeEmail(user_name: string): string {
  return `
    <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; background-color: #f9f9f9; margin: 0; padding: 0; }
          .container { max-width: 600px; margin: 40px auto; background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.1); }
          .header { background: linear-gradient(135deg, #D4AF37 0%, #F4E4A4 50%, #D4AF37 100%); padding: 40px 20px; text-align: center; }
          .header h1 { margin: 0; color: #000; font-size: 28px; font-weight: 300; }
          .content { padding: 40px 30px; color: #333; line-height: 1.6; }
          .content h2 { color: #D4AF37; font-size: 24px; margin-bottom: 20px; font-weight: 400; }
          .content p { margin-bottom: 16px; font-size: 16px; }
          .cta-button { display: inline-block; background: #D4AF37; color: #000; padding: 14px 32px; text-decoration: none; border-radius: 8px; margin: 20px 0; font-weight: 600; }
          .feature-item { padding: 16px; background: #f9f9f9; border-radius: 8px; border-left: 4px solid #D4AF37; margin-bottom: 12px; }
          .feature-item strong { color: #D4AF37; display: block; margin-bottom: 4px; }
          .footer { background: #f9f9f9; padding: 30px; text-align: center; color: #666; font-size: 14px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>✨ Welcome to the I Got Piercings Family! ✨</h1>
          </div>
          <div class="content">
            <h2>Hey ${user_name}! 🎉</h2>
            <p>We're absolutely thrilled to have you join our community of piercing enthusiasts!</p>
            <p>At <strong>I Got Piercings</strong>, we're passionate about helping you express your unique style with premium, hypoallergenic jewelry.</p>

            <div class="feature-item"><strong>🌟 Premium Quality</strong>Titanium, PTFE, and Gold — hypoallergenic materials only</div>
            <div class="feature-item"><strong>🚚 Fast Shipping</strong>Get your new pieces delivered quickly and safely</div>
            <div class="feature-item"><strong>💎 Expert Care Guides</strong>Comprehensive piercing care resources</div>
            <div class="feature-item"><strong>🎁 Black Membership</strong>10% off all orders + free shipping</div>

            <div style="text-align: center;">
              <a href="https://igotpiercings.base44.app/Shop" class="cta-button">Start Exploring Now</a>
              <br/>
              <a href="https://igotpiercings.base44.app/Shop?category=Best%20Sellers" style="display:inline-block;margin-top:12px;color:#D4AF37;text-decoration:none;font-weight:600;">Browse Best Sellers →</a>
            </div>

            <p style="margin-top:30px;">Questions? <a href="mailto:rikardoxbusiness@gmail.com" style="color:#D4AF37;">rikardoxbusiness@gmail.com</a></p>
            <p style="color:#666;">Happy piercing journey!<br/><strong style="color:#D4AF37;">The I Got Piercings Team</strong></p>
          </div>
          <div class="footer">
            <p>Follow us: <a href="https://instagram.com/igotpiercings" style="color:#D4AF37;">📷 Instagram</a> • <a href="https://facebook.com/igotpiercings" style="color:#D4AF37;">👍 Facebook</a></p>
            <p style="font-size:11px;color:#999;">I Got Piercings GmbH · Große Straße 85, 24937 Flensburg, Germany</p>
            <p style="font-size:12px;">© ${new Date().getFullYear()} I Got Piercings. All rights reserved.</p>
          </div>
        </div>
      </body>
    </html>
  `;
}
