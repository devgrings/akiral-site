import { appendFile, readFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fontNames, fontRoles } from "@/content/font-lab";

/**
 * Guarda as escolhas do laboratório de fontes (P19) para o Claude conferir e fixar no site.
 * Só aceita nomes do catálogo; guarda em memória e num arquivo temporário do servidor.
 */
export const dynamic = "force-dynamic";
export const runtime = "nodejs";

type Entry = { at: string; names: Record<string, string>; theme?: string; path?: string; width?: number };
const store = globalThis as typeof globalThis & { __akFontLab?: Entry[]; __akFontLabHits?: Map<string, number[]> };
store.__akFontLab ??= [];
store.__akFontLabHits ??= new Map();
const file = join(tmpdir(), "akiral-font-lab.jsonl");

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const now = Date.now();
  const hits = (store.__akFontLabHits!.get(ip) || []).filter((t) => now - t < 60_000);
  if (hits.length >= 20) return Response.json({ ok: false }, { status: 429 });
  store.__akFontLabHits!.set(ip, [...hits, now]);

  let body: unknown;
  try { body = await req.json(); } catch { return Response.json({ ok: false }, { status: 400 }); }
  const b = body as Partial<Entry>;
  const names: Record<string, string> = {};
  for (const role of Object.keys(fontRoles)) {
    const v = b.names?.[role];
    if (typeof v === "string" && fontNames.has(v)) names[role] = v;
  }
  if (!Object.keys(names).length) return Response.json({ ok: false }, { status: 400 });

  const entry: Entry = {
    at: new Date().toISOString(),
    names,
    theme: b.theme === "dark" ? "dark" : "light",
    path: typeof b.path === "string" ? b.path.slice(0, 80) : undefined,
    width: typeof b.width === "number" ? Math.round(b.width) : undefined,
  };
  store.__akFontLab!.unshift(entry);
  store.__akFontLab!.splice(30);
  try { await appendFile(file, JSON.stringify(entry) + "\n"); } catch {}
  return Response.json({ ok: true });
}

export async function GET() {
  let fromFile: Entry[] = [];
  try {
    fromFile = (await readFile(file, "utf8")).trim().split("\n").filter(Boolean).map((l) => JSON.parse(l)).reverse();
  } catch {}
  const all = store.__akFontLab!.length ? store.__akFontLab! : fromFile;
  return Response.json({ saves: all.slice(0, 10) }, { headers: { "Cache-Control": "no-store" } });
}
