import * as Sentry from "@sentry/nextjs";

export interface ErrorContext {
  [key: string]: unknown;
}

const isSentryConfigured = !!process.env.NEXT_PUBLIC_SENTRY_DSN;

/**
 * Log an error to Sentry (if configured) or console
 */
export function captureError(
  error: Error | string,
  context?: ErrorContext
): void {
  const errorObj = typeof error === "string" ? new Error(error) : error;

  if (isSentryConfigured) {
    Sentry.captureException(errorObj, { extra: context });
  } else {
    console.error("[Error Tracking]", errorObj.message, context);
  }
}

/**
 * Log a message for debugging/informational purposes
 */
export function captureMessage(
  message: string,
  level: "info" | "warning" | "error" = "info"
): void {
  if (isSentryConfigured) {
    Sentry.captureMessage(message, level);
  } else {
    console.log(`[${level.toUpperCase()}]`, message);
  }
}

/**
 * Set user context for error tracking
 */
export function setUserContext(user: {
  id: string;
  email?: string;
  [key: string]: unknown;
}): void {
  if (isSentryConfigured) {
    Sentry.setUser(user);
  } else if (process.env.NODE_ENV === "development") {
    console.log("User context set:", user.id);
  }
}

/**
 * Clear user context (e.g., on logout)
 */
export function clearUserContext(): void {
  if (isSentryConfigured) {
    Sentry.setUser(null);
  } else if (process.env.NODE_ENV === "development") {
    console.log("User context cleared");
  }
}

/**
 * Create a boundary-friendly version of an async function that captures errors
 */
export function withErrorTracking<T extends (...args: unknown[]) => Promise<unknown>>(
  fn: T,
  context?: string
): T {
  return (async (...args: unknown[]) => {
    try {
      return await fn(...args);
    } catch (error) {
      captureError(error as Error, {
        function: context || fn.name,
        arguments: args,
      });
      throw error;
    }
  }) as T;
}

/**
 * React hook for error tracking in components
 */
export function useErrorTracking() {
  return {
    captureError,
    captureMessage,
    setUserContext,
    clearUserContext,
  };
}
