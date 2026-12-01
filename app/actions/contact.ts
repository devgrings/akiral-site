"use server";
import { headers } from "next/headers";

type Values = { name: string; email: string; company: string; message: string };
/** Estados que voltam com `values` para o formulário não perder o que foi digitado. */
export type ContactState =
  | { status: "idle" }
  | { status: "ok" }
  | { status: "invalid"; fields: Partial<Record<"name" | "email" | "message", true>>; values: Values }
  | { status: "not_configured" | "rate_limited" | "error"; values: Values };

// Limite simples em memória: 5 envios por IP a cada 10 minutos.
const hits = new Map<string, number[]>();
const WINDOW = 10 * 60 * 1000;
const MAX = 5;

const clean = (v: FormDataEntryValue | null, max: number) => String(v ?? "").trim().slice(0, max);

/**
 * Envio do formulário de contato (D5).
 * Usa a API HTTP do Resend se RESEND_API_KEY, CONTACT_TO e CONTACT_FROM estiverem definidos;
 * caso contrário responde "not_configured" e a interface orienta para o e-mail contato@akiral.com.
 */
export async function sendContact(_prev: ContactState, form: FormData): Promise<ContactState> {
  // Campo isca: robôs preenchem, pessoas não veem.
  if (clean(form.get("website"), 200)) return { status: "ok" };

  const name = clean(form.get("name"), 120);
  const email = clean(form.get("email"), 200);
  const company = clean(form.get("company"), 160);
  const message = clean(form.get("message"), 4000);
  const values = { name, email, company, message };

  const fields: Partial<Record<"name" | "email" | "message", true>> = {};
  if (name.length < 2) fields.name = true;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) fields.email = true;
  if (message.length < 10) fields.message = true;
  if (Object.keys(fields).length) return { status: "invalid", fields, values };

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  if (recent.length >= MAX) return { status: "rate_limited", values };
  hits.set(ip, [...recent, now]);

  const { RESEND_API_KEY, CONTACT_TO, CONTACT_FROM } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO || !CONTACT_FROM) return { status: "not_configured", values };

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: CONTACT_FROM,
        to: [CONTACT_TO],
        reply_to: email,
        subject: `Contato pelo site — ${name}${company ? ` (${company})` : ""}`,
        text: `Nome: ${name}\nE-mail: ${email}\nEmpresa: ${company || "—"}\n\n${message}`,
      }),
    });
    return res.ok ? { status: "ok" } : { status: "error", values };
  } catch {
    return { status: "error", values };
  }
}
