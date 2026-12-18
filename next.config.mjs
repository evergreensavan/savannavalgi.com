/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "source.unsplash.com" },
    ],
  },
  /**
   * Canonicalize the production hostname.
   *
   * Vercel auto-assigns several `*.vercel.app` aliases to every project
   * (the project name, the team-prefixed name, the old project name we
   * renamed from, etc.). We want one public URL: savannavalgi.com.
   *
   * The host regex catches *any* `*.vercel.app` request and 308-redirects
   * it to the same path on the custom domain. This handles:
   *   - savannavalgi.vercel.app
   *   - clarity-with-savan.vercel.app  (old project name)
   *   - savannavalgi-<hash>-evergreensavans-projects.vercel.app
   *   - any future auto-generated alias
   *
   * Why 308 (not 301):
   *   - 308 = permanent + preserves request method (we only ever serve GET,
   *     so practically equivalent here, but 308 is the modern default).
   *   - Tells Google "the .com is canonical, transfer any signal there."
   *   - Anyone with an old .vercel.app link still lands on the live site.
   */
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            // Named capture group is required by Next's redirect matcher
            // even when we don't use the captured value in the destination.
            value: "(?<vercelhost>.*\\.vercel\\.app)",
          },
        ],
        destination: "https://savannavalgi.com/:path*",
        permanent: true,
      },
      { source: "/spaces", destination: "/", statusCode: 301 },
    ];
  },
};

export default nextConfig;
