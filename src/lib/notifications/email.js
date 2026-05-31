import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

export async function sendEmailAlert(to, data) {
  await transporter.sendMail({
    from: `"Swiggy Coupon Hunt" <${process.env.GMAIL_USER}>`,
    to,
    subject: `Deal Alert: ${data.restaurantName} — Rs.${data.effectivePrice}`,
    html: `
      <div style="font-family:sans-serif;max-width:480px;margin:0 auto;background:#08080F;color:#F9FAFB;padding:32px;border-radius:16px;">
        <h2 style="color:#FF6B35;margin-top:0;">Deal Found!</h2>
        <h3 style="margin-bottom:4px;">${data.restaurantName}</h3>
        <p style="margin:0;color:#9CA3AF;">${data.dishName}</p>
        <div style="margin:24px 0;padding:16px;background:#111118;border-radius:12px;">
          <div style="font-size:2rem;font-weight:bold;color:#10B981;">Rs.${data.effectivePrice}</div>
          ${data.couponCode
            ? `<div style="color:#9CA3AF;margin-top:8px;">Use <strong style="color:#7C3AED;">${data.couponCode}</strong> to save Rs.${data.discount}</div>`
            : ''}
        </div>
        <a href="${process.env.NEXT_PUBLIC_APP_URL}/dashboard"
           style="display:inline-block;background:linear-gradient(135deg,#FF6B35,#7C3AED);color:#fff;padding:12px 24px;border-radius:9999px;text-decoration:none;font-weight:600;">
          Open Swiggy Coupon Hunt
        </a>
      </div>
    `,
  });
}
