/**
 * Centralized application configuration
 * Edit values in .env.local to override for different environments
 */

/**
 * Get the app URL (where the app is hosted)
 * Falls back to localhost for development
 */
export function getAppUrl(): string {
  return process.env.NEXT_PUBLIC_APP_URL || process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
}

/**
 * PostHog configuration
 */
export const posthogConfig = {
  region: (process.env.NEXT_PUBLIC_POSTHOG_REGION || "us") as "us" | "eu",
  get host(): string {
    return `https://${this.region}.i.posthog.com`;
  },
};

/**
 * Stripe configuration
 */
export const stripeConfig = {
  publishableKey: process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || "",
  priceId: process.env.NEXT_PUBLIC_STRIPE_PRICE_ID || "",
};

/**
 * Email configuration
 */
export const emailConfig = {
  from: process.env.RESEND_FROM_EMAIL || "ShipDeck <noreply@shipdeck.dev>",
};

/**
 * App metadata
 */
export const appMetadata = {
  name: "ShipDeck",
  description: "Ship your SaaS in minutes, not months. Next.js 15 + Clerk + Neon + Stripe + PostHog",
  url: getAppUrl(),
};
