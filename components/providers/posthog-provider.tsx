"use client";

import { PostHogProvider as PHProvider } from "posthog-js/react";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, Suspense } from "react";
import posthog from "posthog-js";

// Get PostHog region from environment (us or eu)
const posthogRegion = process.env.NEXT_PUBLIC_POSTHOG_REGION || "us";
const posthogHost = `https://${posthogRegion}.i.posthog.com`;

if (typeof window !== "undefined" && process.env.NEXT_PUBLIC_POSTHOG_KEY) {
  posthog.init(process.env.NEXT_PUBLIC_POSTHOG_KEY, {
    api_host: posthogHost,
    capture_pageview: false, // We'll capture pageviews manually
    persistence: "localStorage",
  });
}

function PostHogProviderInner({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (pathname && process.env.NEXT_PUBLIC_POSTHOG_KEY) {
      let url = window.origin + pathname;
      if (searchParams.toString()) {
        url += `?${searchParams.toString()}`;
      }
      posthog.capture("$pageview", { $current_url: url });
    }
  }, [pathname, searchParams]);

  return <PHProvider client={posthog}>{children}</PHProvider>;
}

export function PostHogProvider({ children }: { children: React.ReactNode }) {
  // Wrap in Suspense to prevent build errors with useSearchParams
  return (
    <Suspense fallback={null}>
      <PostHogProviderInner>{children}</PostHogProviderInner>
    </Suspense>
  );
}
