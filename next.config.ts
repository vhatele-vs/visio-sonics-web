import type { NextConfig } from "next";
import { withSentryConfig } from "@sentry/nextjs/config";

import { buildContentSecurityPolicy } from "./lib/security/csp";

// React needs eval in development for debugging, and HMR needs websockets, so
// the strict policy is applied to production builds only.
const securityHeaders =
  process.env.NODE_ENV === "production"
    ? [
        { key: "Content-Security-Policy", value: buildContentSecurityPolicy() },
        { key: "Strict-Transport-Security", value: "max-age=63072000" },
      ]
    : [];

const nextConfig: NextConfig = {
  reactStrictMode: true,

  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "cdn.sanity.io", pathname: "/images/**" },
    ],
  },

  allowedDevOrigins: ["192.168.0.104", "192.168.0.106", "192.168.0.110"],

  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          ...securityHeaders,
        ],
      },
    ];
  },
};

const sentrySourceMapConfig =
  process.env.SENTRY_AUTH_TOKEN && process.env.SENTRY_ORG && process.env.SENTRY_PROJECT
    ? {
        authToken: process.env.SENTRY_AUTH_TOKEN,
        org: process.env.SENTRY_ORG,
        project: process.env.SENTRY_PROJECT,
      }
    : { sourcemaps: { upload: false } };

export default withSentryConfig(nextConfig, {
  silent: true,
  ...sentrySourceMapConfig,
});
