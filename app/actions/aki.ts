"use server";

import { headers } from "next/headers";
import { getDictionary } from "@/content/dictionary";

const limits = new Map<string, number>();
let windowStart = 0;
let total = 0;

export async function askAki(question: string, locale: string) {
  if (typeof question !== "string" || question.length > 600 || !question.trim()) return { status: "invalid" } as const;
  const key = process.env.OPENAI_API_KEY;
  if (!key) return { status: "offline" } as const;

  const requestHeaders = await headers();
  const client = requestHeaders.get("x-forwarded-for")?.split(",").pop()?.trim() || "unknown";
  if (Date.now() - windowStart >= 600_000) {
    windowStart = Date.now();
    limits.clear();
    total = 0;
  }
  const count = limits.get(client) ?? 0;
  if (count >= 8 || total >= 60) return { status: "limited" } as const;
  limits.set(client, count + 1);
  total++;

  const language = locale === "en" ? "en" : "pt";
  const faq = getDictionary(language).faq.items;
  const instructions = [
    "You are Aki, the Akiral website's AI assistant. Be polite, thoughtful, concise, and natural. Never claim to be human.",
    "Answer safe general questions as well as Akiral questions, using the user's language or the site language as a fallback.",
    "Keep replies appropriate for a public audience including teenagers. Decline unsafe requests and offer safe alternatives. Do not request personal information or provide high-stakes personalized advice.",
    "For Akiral facts rely only on the FAQ below. Acknowledge uncertainty and refer visitors to the team for quotes, commitments or missing details. You cannot take actions or access live data.",
    "Use plain text, no Markdown, and no invented links.",
    `Site language: ${language}. Public FAQ: ${JSON.stringify(faq)}`,
  ].join("\n");

  try {
    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      signal: AbortSignal.timeout(15_000),
      body: JSON.stringify({
        model: process.env.AKI_MODEL || "gpt-4.1-mini",
        instructions,
        input: question.trim(),
        max_output_tokens: 360,
        store: false,
      }),
    });
    if (!response.ok) return { status: "offline" } as const;
    const data: { output?: { type: string; content?: { type: string; text?: string; refusal?: string }[] }[] } = await response.json();
    const answer = data.output?.filter((item) => item.type === "message")
      .flatMap((item) => item.content ?? [])
      .map((part) => part.type === "output_text" ? part.text : part.type === "refusal" ? part.refusal : "")
      .filter(Boolean).join("\n").trim();
    return answer ? { status: "ok", answer } as const : { status: "offline" } as const;
  } catch {
    return { status: "offline" } as const;
  }
}
