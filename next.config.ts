import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
  { key: "X-Frame-Options", value: "DENY" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Optional isolated build directory (e.g. NEXT_DIST_DIR=.next-prod) so production
  // builds and QA never overwrite a developer's running `next dev` output in .next/.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  experimental: {
    // Enables app/global-not-found.tsx for unmatched routes with app/[locale] as root layout.
    globalNotFound: true,
  },
  turbopack: {
    root: process.cwd(),
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
