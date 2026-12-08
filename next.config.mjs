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
    // CSS embutido no HTML: o site é pequeno e assim nada bloqueia a primeira pintura.
    inlineCss: true,
  },
  images: { formats: ["image/avif", "image/webp"], minimumCacheTTL: 2592000 },
  // www.akiral.com servia as mesmas páginas com 200: redireciona tudo para o domínio sem www (auditoria de SEO)
  async redirects() {
    return [
      { source: "/:path*", has: [{ type: "host", value: "www[.]akiral[.]com" }], destination: "https://akiral.com/:path*", permanent: true },
    ];
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // arquivos de marca têm versão no nome (ex.: .v2.webp): cache de um ano
      { source: "/brand/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
    ];
  },
};

export default nextConfig;
