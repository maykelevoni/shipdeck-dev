/**
 * AI Integration utilities
 * Supports both OpenAI and Anthropic (Claude)
 */

import OpenAI from "openai";
import Anthropic from "@anthropic-ai/sdk";

// Initialize OpenAI client
const openai = process.env.OPENAI_API_KEY
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

// Initialize Anthropic client
const anthropic = process.env.ANTHROPIC_API_KEY
  ? new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })
  : null;

/**
 * Generate text completion using OpenAI
 */
export async function generateWithOpenAI(prompt: string, options?: {
  model?: string;
  maxTokens?: number;
}) {
  if (!openai) {
    throw new Error("OpenAI API key not configured");
  }

  const completion = await openai.chat.completions.create({
    model: options?.model || "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
    max_tokens: options?.maxTokens || 1000,
  });

  return completion.choices[0]?.message?.content || "";
}

/**
 * Generate text completion using Claude (Anthropic)
 */
export async function generateWithClaude(prompt: string, options?: {
  model?: string;
  maxTokens?: number;
}) {
  if (!anthropic) {
    throw new Error("Anthropic API key not configured");
  }

  const msg = await anthropic.messages.create({
    model: options?.model || "claude-3-5-haiku-20241022",
    max_tokens: options?.maxTokens || 1000,
    messages: [{ role: "user", content: prompt }],
  });

  // Handle different content block types from Claude
  const firstBlock = msg.content[0];
  if (firstBlock && "text" in firstBlock) {
    return firstBlock.text;
  }
  return "";
}

/**
 * Generate AI completion with automatic fallback
 * Tries OpenAI first, falls back to Claude if configured
 */
export async function generateAI(
  prompt: string,
  options?: { provider?: "openai" | "claude" | "auto"; model?: string; maxTokens?: number }
): Promise<string> {
  const { provider = "auto", model, maxTokens } = options || {};

  // If specific provider requested
  if (provider === "openai") {
    return await generateWithOpenAI(prompt, { model, maxTokens });
  }

  if (provider === "claude") {
    return await generateWithClaude(prompt, { model, maxTokens });
  }

  // Auto mode: try OpenAI first, then Claude
  if (openai) {
    try {
      return await generateWithOpenAI(prompt, { model, maxTokens });
    } catch (error) {
      console.error("OpenAI failed, trying Claude:", error);
    }
  }

  if (anthropic) {
    return await generateWithClaude(prompt, { model, maxTokens });
  }

  throw new Error("No AI provider configured. Add OPENAI_API_KEY or ANTHROPIC_API_KEY to .env.local");
}
