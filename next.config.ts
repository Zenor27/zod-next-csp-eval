import type { NextConfig } from "next";

const cspHeader = "default-src 'self' 'unsafe-inline' *";

const nextConfig: NextConfig = {
  headers: async () => {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Content-Security-Policy",
            value:
              cspHeader.replace(/\s{2,}/g, " ").trim() +
              " report-uri /csp-report",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
