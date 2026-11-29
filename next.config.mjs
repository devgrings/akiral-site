// JavaScript puro (sem TypeScript): o servidor da Hostinger tem glibc antiga, o SWC nativo
// não carrega e o fallback em WebAssembly não consegue transpilar next.config.ts.

/** Cabeçalhos de segurança aplicados a todas as respostas (Marco 8). */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'" },
];

/** @type {import("next").NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  experimental: {
    // Dois layouts raiz (PT e EN) para <html lang> correto; o 404 global vem de app/global-not-found.tsx.
    globalNotFound: true,
  },
  images: { formats: ["image/avif", "image/webp"] },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
