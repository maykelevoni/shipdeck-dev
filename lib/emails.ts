import { Resend } from "resend";
import { emailConfig } from "@/lib/config";

const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

/**
 * Send a welcome email to a new user
 */
export async function sendWelcomeEmail(email: string, name?: string | null) {
  if (!resend) {
    console.log("Resend not configured, skipping welcome email for:", email);
    return;
  }

  const firstName = name?.split(" ")[0] || "there";

  try {
    await resend.emails.send({
      from: emailConfig.from,
      to: email,
      subject: "Welcome to ShipDeck!",
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 560px; margin: 0 auto; padding: 40px 20px;">
          <h1 style="font-size: 24px; font-weight: 700; color: #111; margin-bottom: 16px;">
            Welcome to ShipDeck, ${firstName}!
          </h1>
          <p style="font-size: 16px; color: #555; line-height: 1.6; margin-bottom: 24px;">
            Your account is set up and ready to go. Here's what you can do next:
          </p>
          <ul style="font-size: 15px; color: #555; line-height: 1.8; padding-left: 20px; margin-bottom: 24px;">
            <li>Explore your dashboard</li>
            <li>Set up your profile</li>
            <li>Check out the documentation</li>
          </ul>
          <a href="${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/dashboard"
             style="display: inline-block; background: #111; color: #fff; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-size: 14px; font-weight: 600;">
            Go to Dashboard
          </a>
          <p style="font-size: 13px; color: #999; margin-top: 32px; border-top: 1px solid #eee; padding-top: 16px;">
            If you didn't create this account, you can safely ignore this email.
          </p>
        </div>
      `,
    });
    console.log("Welcome email sent to:", email);
  } catch (error) {
    console.error("Failed to send welcome email:", error);
  }
}

/**
 * Send a purchase receipt email
 */
export async function sendPurchaseReceipt(
  email: string,
  name: string | null | undefined,
  amount: number,
  productName: string
) {
  if (!resend) {
    console.log("Resend not configured, skipping receipt for:", email);
    return;
  }

  const firstName = name?.split(" ")[0] || "there";
  const formattedAmount = `$${(amount / 100).toFixed(2)}`;

  try {
    await resend.emails.send({
      from: emailConfig.from,
      to: email,
      subject: `Receipt for your ${productName} purchase`,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 560px; margin: 0 auto; padding: 40px 20px;">
          <h1 style="font-size: 24px; font-weight: 700; color: #111; margin-bottom: 16px;">
            Payment Confirmed
          </h1>
          <p style="font-size: 16px; color: #555; line-height: 1.6; margin-bottom: 24px;">
            Hey ${firstName}, thanks for your purchase! Here's your receipt:
          </p>
          <div style="background: #f9f9f9; border-radius: 8px; padding: 20px; margin-bottom: 24px;">
            <table style="width: 100%; font-size: 15px; color: #333;">
              <tr>
                <td style="padding: 8px 0; color: #777;">Product</td>
                <td style="padding: 8px 0; text-align: right; font-weight: 600;">${productName}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #777;">Amount</td>
                <td style="padding: 8px 0; text-align: right; font-weight: 600;">${formattedAmount}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #777;">Date</td>
                <td style="padding: 8px 0; text-align: right;">${new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</td>
              </tr>
            </table>
          </div>
          <a href="${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/billing"
             style="display: inline-block; background: #111; color: #fff; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-size: 14px; font-weight: 600;">
            View Billing
          </a>
          <p style="font-size: 13px; color: #999; margin-top: 32px; border-top: 1px solid #eee; padding-top: 16px;">
            Questions? Reply to this email or visit our documentation.
          </p>
        </div>
      `,
    });
    console.log("Receipt email sent to:", email);
  } catch (error) {
    console.error("Failed to send receipt email:", error);
  }
}

/**
 * Send a welcome email to a user who purchased (account auto-created)
 */
export async function sendPurchaseWelcomeEmail(email: string, name?: string | null) {
  if (!resend) {
    console.log("Resend not configured, skipping purchase welcome email for:", email);
    return;
  }

  const firstName = name?.split(" ")[0] || "there";

  try {
    await resend.emails.send({
      from: emailConfig.from,
      to: email,
      subject: "Your ShipDeck access is ready!",
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 560px; margin: 0 auto; padding: 40px 20px;">
          <h1 style="font-size: 24px; font-weight: 700; color: #111; margin-bottom: 16px;">
            Welcome to ShipDeck, ${firstName}!
          </h1>
          <p style="font-size: 16px; color: #555; line-height: 1.6; margin-bottom: 24px;">
            Thanks for your purchase! Your account has been created automatically using your payment email.
          </p>
          <p style="font-size: 16px; color: #555; line-height: 1.6; margin-bottom: 24px;">
            Sign in to access your dashboard, download the source code, and start building.
          </p>
          <a href="${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/sign-in"
             style="display: inline-block; background: #111; color: #fff; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-size: 14px; font-weight: 600;">
            Sign In to Your Account
          </a>
          <p style="font-size: 14px; color: #555; margin-top: 24px; line-height: 1.6;">
            You can sign in with your email (${email}) using a social login provider, or request a password reset to set a password.
          </p>
          <p style="font-size: 13px; color: #999; margin-top: 32px; border-top: 1px solid #eee; padding-top: 16px;">
            Need help? Reply to this email or check our documentation.
          </p>
        </div>
      `,
    });
    console.log("Purchase welcome email sent to:", email);
  } catch (error) {
    console.error("Failed to send purchase welcome email:", error);
  }
}
