/** @type {import('next').NextConfig} */
const nextConfig = {
  // Disable cacheComponents so top-level `await connection()` forces per-request SSR cleanly
  cacheComponents: false,
  images: {
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
