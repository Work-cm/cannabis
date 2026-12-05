/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverActions: {
      bodySizeLimit: "10mb",
    },
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.cannabislap.com" }],
        destination: "https://cannabislap.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
