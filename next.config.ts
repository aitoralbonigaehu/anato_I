import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // A second build folder (NEXT_DIST_DIR) lets a production build be measured while `next dev` uses .next.
  ...(process.env.NEXT_DIST_DIR ? { distDir: process.env.NEXT_DIST_DIR } : {}),
  // The dev-only "N" badge sat on the folded index rail (bottom left); build errors still show.
  devIndicators: false,
  // Course materials are viewable in the app and kept out of search results.
  async headers() {
    const headers = [{ key: "X-Robots-Tag", value: "noindex" }];
    return [
      { source: "/belortzioak-irudiak/:file*", headers },
      { source: "/med1-anatomia/:path*", headers },
    ];
  },
  async redirects() {
    return [{ source: "/med1-anatomia", destination: "/med1-anatomia/index.html", permanent: false }];
  },
};

export default nextConfig;
