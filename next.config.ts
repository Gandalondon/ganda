import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "a.storyblok.com" }],
  },
  async redirects() {
    // Sniff moved to its own site (getsniff.app); the old copy here was removed to save Vercel storage (4 Nov 2026)
    return [
      { source: "/sniff", destination: "https://getsniff.app", permanent: true },
      { source: "/sniff/:path*", destination: "https://getsniff.app", permanent: true },
      // Forn moved to its own site (getforn.app, 21 Nov 2026); the old copy here was removed
      { source: "/forn", destination: "https://getforn.app", permanent: true },
      { source: "/forn/:path*", destination: "https://getforn.app", permanent: true },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/lionel",
        destination: "/lionel/index.html",
      },
      {
        // Intel's privacy page (static, noindex), linked from the app's info screen
        source: "/intel/privacy",
        destination: "/intel/privacy.html",
      },
      {
        // Woden concept page (static, noindex), built in ~/Woden/site
        source: "/woden",
        destination: "/woden/index.html",
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Content-Security-Policy",
            value: "frame-ancestors 'self' https://app.storyblok.com",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
