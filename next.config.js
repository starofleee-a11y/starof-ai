/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    return [{ source: "/workflow", destination: "/consulting", permanent: true }];
  },
  async rewrites() {
    return [{ source: "/boknyang", destination: "/boknyang/index.html" }];
  },
};
module.exports = nextConfig;
