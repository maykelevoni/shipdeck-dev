"use client";

import { useEffect } from "react";
import { AlertCircle, RefreshCw, Home } from "lucide-react";

/**
 * Global error boundary for the entire Next.js application.
 * This catches errors that occur in the root layout itself.
 * Must include its own <html> and <body> tags since the root layout
 * may not have rendered when this error boundary is triggered.
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Global error:", error);
  }, [error]);

  return (
    <html lang="en">
      <body className="bg-[#09090b] text-white antialiased">
        <div className="flex items-center justify-center min-h-screen px-4">
          <div className="max-w-md w-full rounded-xl border border-[#27272a] bg-[#18181b] p-8 shadow-lg">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-full bg-red-500/10 text-red-500">
                <AlertCircle className="w-6 h-6" />
              </div>
              <h1 className="text-xl font-semibold tracking-tight">
                Something went wrong
              </h1>
            </div>

            <p className="text-[#a1a1aa] text-sm mb-6">
              We encountered an unexpected error. This has been logged and
              we&apos;ll look into it.
            </p>

            {process.env.NODE_ENV === "development" && (
              <div className="p-3 bg-[#27272a] rounded-lg mb-6">
                <p className="text-xs font-mono text-red-400 break-words">
                  {error.message}
                </p>
                {error.digest && (
                  <p className="text-xs font-mono text-[#a1a1aa] mt-1">
                    Error ID: {error.digest}
                  </p>
                )}
              </div>
            )}

            <div className="flex gap-3">
              <button
                onClick={reset}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-md bg-white text-black px-4 py-2.5 text-sm font-medium hover:bg-white/90 transition-colors"
              >
                <RefreshCw className="w-4 h-4" />
                Try Again
              </button>
              <a
                href="/"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-[#27272a] bg-transparent px-4 py-2.5 text-sm font-medium text-white hover:bg-[#27272a] transition-colors"
              >
                <Home className="w-4 h-4" />
                Home
              </a>
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}
