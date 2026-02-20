import { NextRequest, NextResponse } from "next/server";
import { posthogConfig } from "@/lib/config";

// PostHog reverse proxy to bypass ad-blockers
// This proxies events from /ingest/* to PostHog's actual API
// Uses configurable region (us/eu) from environment
export async function POST(req: NextRequest) {
  try {
    const body = await req.text();
    const path = req.nextUrl.pathname.replace("/api/webhooks/posthog", "");

    // Forward to PostHog's ingest API using configured region
    const response = await fetch(`${posthogConfig.host}${path}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body,
    });

    if (!response.ok) {
      console.error("PostHog proxy error:", response.status, response.statusText);
    }

    return new NextResponse(response.body, {
      status: response.status,
      headers: {
        "Content-Type": "application/json",
      },
    });
  } catch (error) {
    console.error("PostHog proxy error:", error);
    return NextResponse.json({ error: "Proxy failed" }, { status: 500 });
  }
}
