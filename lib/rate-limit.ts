/**
 * Rate limiting utility for API routes
 * Uses in-memory storage for development
 * For production, consider using Upstash Redis (https://upstash.com)
 */

import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";

interface RateLimitEntry {
  count: number;
  resetTime: number;
}

const rateLimitStore = new Map<string, RateLimitEntry>();

/**
 * Clean up expired entries from the in-memory store
 */
function cleanupExpiredEntries() {
  const now = Date.now();
  for (const [key, entry] of rateLimitStore.entries()) {
    if (now > entry.resetTime) {
      rateLimitStore.delete(key);
    }
  }
}

// Run cleanup every 5 minutes (server-side only)
if (typeof window === "undefined") {
  setInterval(cleanupExpiredEntries, 5 * 60 * 1000);
}

/**
 * Get the client identifier for rate limiting
 * Uses user ID if authenticated, otherwise falls back to IP
 */
export async function getClientIdentifier(request: NextRequest): Promise<string> {
  try {
    const { userId } = await auth();
    if (userId) {
      return `user:${userId}`;
    }
  } catch {
    // Auth failed, fall back to IP
  }

  // Fall back to IP address
  const forwarded = request.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0] || request.headers.get("x-real-ip") || "unknown";
  return `ip:${ip}`;
}

/**
 * Check if a request should be rate limited
 * @param identifier - Unique identifier (userId, IP, etc.)
 * @param limit - Maximum number of requests allowed
 * @param windowSeconds - Time window in seconds
 * @returns Object with success flag and remaining count
 */
export function rateLimit(
  identifier: string,
  limit: number = 10,
  windowSeconds: number = 60
): { success: boolean; remaining: number; resetTime: number } {
  const now = Date.now();
  const windowMs = windowSeconds * 1000;

  // Get or create entry for this identifier
  let entry = rateLimitStore.get(identifier);

  if (!entry || now > entry.resetTime) {
    // Create new entry or reset expired window
    entry = {
      count: 1,
      resetTime: now + windowMs,
    };
    rateLimitStore.set(identifier, entry);
    return { success: true, remaining: limit - 1, resetTime: entry.resetTime };
  }

  // Increment count
  entry.count++;

  if (entry.count > limit) {
    return { success: false, remaining: 0, resetTime: entry.resetTime };
  }

  return { success: true, remaining: limit - entry.count, resetTime: entry.resetTime };
}

/**
 * Rate limit middleware for API routes
 * Returns a 429 response if rate limited, null otherwise
 */
export async function withRateLimit(
  request: NextRequest,
  config: { limit: number; window: number; key: string }
): Promise<NextResponse | null> {
  const identifier = await getClientIdentifier(request);
  const fullKey = `${config.key}:${identifier}`;

  const result = rateLimit(fullKey, config.limit, config.window);

  if (!result.success) {
    const retryAfter = Math.ceil((result.resetTime - Date.now()) / 1000);
    return NextResponse.json(
      {
        error: "Too many requests",
        message: `Rate limit exceeded. Try again in ${retryAfter} seconds.`,
      },
      {
        status: 429,
        headers: {
          "X-RateLimit-Limit": config.limit.toString(),
          "X-RateLimit-Remaining": "0",
          "X-RateLimit-Reset": new Date(result.resetTime).toISOString(),
          "Retry-After": retryAfter.toString(),
        },
      }
    );
  }

  // Return null if not rate limited (route can proceed)
  return null;
}

/**
 * Rate limit configurations for different endpoint types
 */
export const RATE_LIMITS = {
  /** Authentication endpoints - stricter limits */
  auth: { limit: 5, window: 60, key: "auth" },

  /** Email sending - very strict */
  email: { limit: 3, window: 3600, key: "email" },

  /** Payment webhooks - higher limit, trusted source */
  webhook: { limit: 100, window: 60, key: "webhook" },

  /** General API routes */
  api: { limit: 30, window: 60, key: "api" },

  /** Stripe checkout - moderate limit */
  checkout: { limit: 5, window: 60, key: "checkout" },

  /** Customer portal */
  portal: { limit: 10, window: 60, key: "portal" },
} as const;
