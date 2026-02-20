import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { generateAI } from "@/lib/ai";
import { withRateLimit, RATE_LIMITS } from "@/lib/rate-limit";

// Rate limiting for AI API (stricter - more expensive operation)
const aiRateLimit = {
  limit: 20,
  window: 60, // 20 requests per minute
  key: "ai-generate",
};

/**
 * Sanitize user input to prevent injection attacks and malicious content
 */
function sanitizePrompt(input: string): string {
  return input
    .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, "") // Remove script tags (use [\s\S] instead of . with s flag)
    .replace(/<[^>]*>/g, "")                      // Remove HTML tags
    .replace(/\u0000/g, "")                        // Remove null bytes
    .trim()
    .substring(0, 10000);                         // Limit length
}

export async function POST(req: NextRequest) {
  // Apply rate limiting
  const rateLimitResult = await withRateLimit(req, aiRateLimit);
  if (rateLimitResult) return rateLimitResult;

  // Require authentication
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { prompt, provider, model, maxTokens } = await req.json();

    if (!prompt || typeof prompt !== "string") {
      return NextResponse.json(
        { error: "Prompt is required and must be a string" },
        { status: 400 }
      );
    }

    // Sanitize prompt to remove potentially malicious content
    const cleanPrompt = sanitizePrompt(prompt);

    if (cleanPrompt.length === 0) {
      return NextResponse.json(
        { error: "Prompt cannot be empty or contain only invalid characters" },
        { status: 400 }
      );
    }

    if (prompt.length > 10000) {
      return NextResponse.json(
        { error: "Prompt too long. Maximum 10,000 characters." },
        { status: 400 }
      );
    }

    const result = await generateAI(cleanPrompt, {
      provider,
      model,
      maxTokens,
    });

    return NextResponse.json({ result });
  } catch (error) {
    console.error("AI generation error:", error);

    // Return user-friendly error message
    const errorMessage =
      error instanceof Error ? error.message : "Failed to generate AI response";

    // Check if it's an API key error
    if (errorMessage.includes("API key")) {
      return NextResponse.json(
        {
          error: "AI service not configured. Please add OPENAI_API_KEY or ANTHROPIC_API_KEY to your environment variables."
        },
        { status: 503 }
      );
    }

    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}
