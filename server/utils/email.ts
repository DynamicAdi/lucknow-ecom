/**
 * Chikankari transactional email templates.
 *
 * Each function returns { subject, html } ready to hand to nuxt-nodemailer's
 * sendMail(). HTML is built with inline styles and table-based layout on
 * purpose — that's still the only way to get consistent rendering across
 * Outlook, Gmail, and mobile mail clients.
 *
 * Usage:
 *   import { otpEmail } from '~/server/utils/email/template'
 *   const { subject, html } = otpEmail({ name: 'Aisha', otp: '482913' })
 *   await sendMail({ to: user.email, subject, html })
 */

/* ------------------------------------------------------------------ */
/*  Shared types                                                       */
/* ------------------------------------------------------------------ */

export interface EmailTemplate {
  subject: string
  html: string
}

export interface OrderItem {
  name: string
  qty: number
  price: number
}

/* ------------------------------------------------------------------ */
/*  Brand tokens                                                       */
/* ------------------------------------------------------------------ */

const brand = {
  bg: "#F4F1E8",
  card: "#FFFFFF",
  border: "#E4DFD1",
  ink: "#1C1A17",
  muted: "#8A8478",
  green: "#00573D",
  greenSoft: "#00573D14",
  greenGradientTop: "#087652",
  gold: "#A6842E",
  danger: "#C0503F",
  dangerSoft: "#C0503F12",
  sans: "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif",
  serif: "'Fraunces', Georgia, 'Times New Roman', serif",
}

const SUPPORT_EMAIL = "support@chikankari.com"
const CURRENCY = "₹"

/* ------------------------------------------------------------------ */
/*  Layout + small building blocks                                     */
/* ------------------------------------------------------------------ */

function money(amount: number, currency = CURRENCY) {
  return `${currency}${amount.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}

function ctaButton(label: string, url: string) {
  return `
  <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:28px auto 4px;">
    <tr>
      <td style="border-radius:8px;background-color:${brand.green};background-image:linear-gradient(180deg, ${brand.greenGradientTop} 0%, ${brand.green} 100%);">
        <a href="${url}" style="display:inline-block;padding:14px 34px;font-family:${brand.sans};font-size:14px;font-weight:600;color:#ffffff;text-decoration:none;letter-spacing:0.2px;">
          ${label}
        </a>
      </td>
    </tr>
  </table>`
}

function detailsTable(rows: Array<[string, string]>) {
  return `
  <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin:20px 0;border-top:1px solid ${brand.border};border-bottom:1px solid ${brand.border};">
    ${rows
      .map(
        ([label, value], i) => `
    <tr>
      <td style="padding:10px 0 10px ${i === 0 ? "0" : "0"};font-family:${brand.sans};font-size:13px;color:${brand.muted};${i > 0 ? `border-top:1px solid ${brand.border};` : ""}">${label}</td>
      <td align="right" style="padding:10px 0;font-family:${brand.sans};font-size:13px;color:${brand.ink};font-weight:600;${i > 0 ? `border-top:1px solid ${brand.border};` : ""}">${value}</td>
    </tr>`
      )
      .join("")}
  </table>`
}

function itemsTable(items: OrderItem[], total: number, currency = CURRENCY) {
  const rows = items
    .map(
      (item) => `
    <tr>
      <td style="padding:10px 0;font-family:${brand.sans};font-size:13px;color:${brand.ink};border-top:1px solid ${brand.border};">
        ${item.name}<br/>
        <span style="color:${brand.muted};font-size:12px;">Qty ${item.qty}</span>
      </td>
      <td align="right" style="padding:10px 0;font-family:${brand.sans};font-size:13px;color:${brand.ink};border-top:1px solid ${brand.border};white-space:nowrap;">
        ${money(item.price * item.qty, currency)}
      </td>
    </tr>`
    )
    .join("")

  return `
  <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin:20px 0 0;">
    ${rows}
    <tr>
      <td style="padding:14px 0 0;font-family:${brand.sans};font-size:14px;color:${brand.ink};font-weight:700;border-top:1px solid ${brand.ink};">Total</td>
      <td align="right" style="padding:14px 0 0;font-family:${brand.sans};font-size:14px;color:${brand.ink};font-weight:700;border-top:1px solid ${brand.ink};">${money(total, currency)}</td>
    </tr>
  </table>`
}

/**
 * Wraps a content block in the full HTML document: accent bar, wordmark,
 * white content card, footer. Every template below builds `bodyHtml` and
 * hands it to this function.
 */
function wrapEmail(options: { preheader: string; heading: string; bodyHtml: string }) {
  const { preheader, heading, bodyHtml } = options

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<meta http-equiv="X-UA-Compatible" content="IE=edge" />
<title>${heading}</title>
<style>
  @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&display=swap');
  @media only screen and (max-width: 620px) {
    .email-container { width: 100% !important; }
    .email-card { padding: 28px 22px !important; }
  }
</style>
</head>
<body style="margin:0;padding:0;background-color:${brand.bg};">
  <span style="display:none;font-size:1px;color:${brand.bg};line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;">
    ${preheader}
  </span>

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:${brand.bg};">
    <tr>
      <td align="center" style="padding:40px 16px;">
        <table role="presentation" class="email-container" width="600" cellpadding="0" cellspacing="0" border="0" style="width:600px;max-width:100%;">

          <!-- wordmark -->
          <tr>
            <td align="center" style="padding-bottom:24px;">
              <span style="font-family:${brand.serif};font-size:20px;color:${brand.ink};letter-spacing:0.2px;">Chikankari</span><br/>
              <span style="display:inline-block;width:36px;height:2px;background-color:${brand.gold};margin-top:8px;"></span>
            </td>
          </tr>

          <!-- card -->
          <tr>
            <td class="email-card" style="background-color:${brand.card};border:1px solid ${brand.border};border-radius:12px;padding:40px;">
              ${bodyHtml}
            </td>
          </tr>

          <!-- footer -->
          <tr>
            <td align="center" style="padding:28px 20px 0;">
              <p style="margin:0 0 6px;font-family:${brand.sans};font-size:12px;color:${brand.muted};">
                Chikankari · Lucknow, India
              </p>
              <p style="margin:0;font-family:${brand.sans};font-size:12px;color:${brand.muted};">
                Questions? Write to <a href="mailto:${SUPPORT_EMAIL}" style="color:${brand.green};text-decoration:none;">${SUPPORT_EMAIL}</a>
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
}

function heading(text: string) {
  return `<h1 style="margin:0 0 12px;font-family:${brand.serif};font-size:26px;font-weight:600;color:${brand.ink};">${text}</h1>`
}

function paragraph(text: string) {
  return `<p style="margin:0 0 16px;font-family:${brand.sans};font-size:14px;line-height:1.6;color:${brand.muted};">${text}</p>`
}

/* ------------------------------------------------------------------ */
/*  1. OTP verification                                                 */
/* ------------------------------------------------------------------ */

export function otpEmail(data: { name: string; otp: string; expiresInMinutes?: number }): EmailTemplate {
  const expires = 10

  const bodyHtml = `
    ${heading("Verify it's you")}
    ${paragraph(`Hi ${data.name || "User"}, use the code below to finish setting up your account. It's valid for ${expires} minutes.`)}
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:24px auto;">
      <tr>
        <td style="background-color:${brand.greenSoft};border-radius:10px;padding:18px 28px;">
          <span style="font-family:${brand.serif};font-size:32px;font-weight:600;letter-spacing:10px;color:${brand.green};">${data.otp}</span>
        </td>
      </tr>
    </table>
    ${paragraph("Didn't request this code? You can safely ignore this email — your account is still secure.")}
  `

  return {
    subject: `🧵 Your Chikankari verification code`,
    html: wrapEmail({
      preheader: `Your verification code is ${data.otp}`,
      heading: "Verify your email",
      bodyHtml,
    }),
  }
}

/* ------------------------------------------------------------------ */
/*  2. Account created                                                  */
/* ------------------------------------------------------------------ */

export function accountCreatedEmail(data: { name: string; shopUrl?: string }): EmailTemplate {
  const bodyHtml = `
    ${heading(`Welcome to the atelier, ${data.name}`)}
    ${paragraph("Your Chikankari account is live. From here you can track orders, save pieces to your wishlist, and check out faster next time.")}
    ${paragraph("Every piece in our catalogue is made by hand — thank you for supporting that craft.")}
    ${ctaButton("Start exploring", data.shopUrl ?? "https://chikankari.com/shop")}
  `

  return {
    subject: `Welcome to Chikankari, ${data.name} 🌿`,
    html: wrapEmail({
      preheader: "Your account is ready — here's what you can do next.",
      heading: "Welcome to Chikankari",
      bodyHtml,
    }),
  }
}

/* ------------------------------------------------------------------ */
/*  3. Account deleted                                                  */
/* ------------------------------------------------------------------ */

export function accountDeletedEmail(data: { name: string; deletedOn?: string }): EmailTemplate {
  const date = data.deletedOn ?? new Date().toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" })

  const bodyHtml = `
    ${heading("Your account has been deleted")}
    ${paragraph(`Hi ${data.name}, this confirms your Chikankari account and personal data were deleted on ${date}, in line with our privacy policy.`)}
    ${paragraph(`If you didn't request this, contact us immediately at <a href="mailto:${SUPPORT_EMAIL}" style="color:${brand.green};">${SUPPORT_EMAIL}</a> — we can help you recover access within a short window.`)}
  `

  return {
    subject: "Confirming your Chikankari account deletion",
    html: wrapEmail({
      preheader: `Your account was deleted on ${date}.`,
      heading: "Account deleted",
      bodyHtml,
    }),
  }
}

/* ------------------------------------------------------------------ */
/*  4. Order received (placed)                                          */
/* ------------------------------------------------------------------ */

export function orderReceivedEmail(data: {
  name: string
  orderId: string
  items: OrderItem[]
  total: number
  currency?: string
  trackingUrl?: string
}): EmailTemplate {
  const bodyHtml = `
    ${heading("Thank you for your order")}
    ${paragraph(`Hi ${data.name}, we've received order <strong style="color:${brand.ink};">#${data.orderId}</strong> and we're already threading the needle.`)}
    ${itemsTable(data.items, data.total, data.currency)}
    ${ctaButton("Track your order", data.trackingUrl ?? `https://chikankari.com/orders/${data.orderId}`)}
  `

  return {
    subject: `Order confirmed — we're threading the needle 🧵`,
    html: wrapEmail({
      preheader: `Order #${data.orderId} confirmed — total ${money(data.total, data.currency)}.`,
      heading: "Order received",
      bodyHtml,
    }),
  }
}

/* ------------------------------------------------------------------ */
/*  5. Payment received                                                 */
/* ------------------------------------------------------------------ */

export function paymentReceivedEmail(data: {
  name: string
  orderId: string
  amount: number
  method?: string
  currency?: string
  invoiceUrl?: string
}): EmailTemplate {
  const bodyHtml = `
    ${heading("Payment received")}
    ${paragraph(`Hi ${data.name}, thank you — we've received your payment for order #${data.orderId}.`)}
    ${detailsTable([
      ["Order ID", `#${data.orderId}`],
      ["Amount paid", money(data.amount, data.currency)],
      ["Method", data.method ?? "Card"],
    ])}
    ${ctaButton("View invoice", data.invoiceUrl ?? `https://chikankari.com/orders/${data.orderId}/invoice`)}
  `

  return {
    subject: `💚 Payment received for order #${data.orderId}`,
    html: wrapEmail({
      preheader: `We've received ${money(data.amount, data.currency)} for order #${data.orderId}.`,
      heading: "Payment received",
      bodyHtml,
    }),
  }
}

/* ------------------------------------------------------------------ */
/*  6. Order delivered                                                  */
/* ------------------------------------------------------------------ */

export function orderDeliveredEmail(data: {
  name: string
  orderId: string
  deliveredOn?: string
  reviewUrl?: string
}): EmailTemplate {
  const date = data.deliveredOn ?? new Date().toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" })

  const bodyHtml = `
    ${heading("It's arrived")}
    ${paragraph(`Hi ${data.name}, order <strong style="color:${brand.ink};">#${data.orderId}</strong> was delivered on ${date}. We hope it was worth the wait.`)}
    ${paragraph("If a few minutes with a review isn't too much to ask, it genuinely helps our artisans get seen.")}
    ${ctaButton("Leave a review", data.reviewUrl ?? `https://chikankari.com/orders/${data.orderId}/review`)}
  `

  return {
    subject: "Delivered! Your Chikankari piece has arrived 🎉",
    html: wrapEmail({
      preheader: `Order #${data.orderId} was delivered on ${date}.`,
      heading: "Order delivered",
      bodyHtml,
    }),
  }
}

/* ------------------------------------------------------------------ */
/*  7. Order cancelled                                                  */
/* ------------------------------------------------------------------ */

export function orderCancelledEmail(data: {
  name: string
  orderId: string
  reason?: string
  refundAmount?: number
  currency?: string
}): EmailTemplate {
  const bodyHtml = `
    ${heading("Your order has been cancelled")}
    ${paragraph(`Hi ${data.name}, order <strong style="color:${brand.ink};">#${data.orderId}</strong> has been cancelled${data.reason ? `: ${data.reason}` : "."}`)}
    ${
      data.refundAmount
        ? detailsTable([
            ["Order ID", `#${data.orderId}`],
            ["Refund amount", money(data.refundAmount, data.currency)],
            ["Expected in", "5–7 business days"],
          ])
        : ""
    }
    ${paragraph(`Questions about this? Reply to this email or write to <a href="mailto:${SUPPORT_EMAIL}" style="color:${brand.green};">${SUPPORT_EMAIL}</a>.`)}
    ${ctaButton("Continue shopping", "https://chikankari.com/shop")}
  `

  return {
    subject: `Order #${data.orderId} has been cancelled`,
    html: wrapEmail({
      preheader: data.refundAmount
        ? `Refund of ${money(data.refundAmount, data.currency)} is on its way.`
        : `Order #${data.orderId} has been cancelled.`,
      heading: "Order cancelled",
      bodyHtml,
    }),
  }
}

/* ------------------------------------------------------------------ */
/*  Convenience map — handy when the template key is chosen dynamically */
/* ------------------------------------------------------------------ */

export const emailTemplates = {
  otp: otpEmail,
  accountCreated: accountCreatedEmail,
  accountDeleted: accountDeletedEmail,
  orderReceived: orderReceivedEmail,
  paymentReceived: paymentReceivedEmail,
  orderDelivered: orderDeliveredEmail,
  orderCancelled: orderCancelledEmail,
}