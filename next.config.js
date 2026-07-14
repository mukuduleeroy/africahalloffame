/** @type {import('next').NextConfig} */
const nextConfig = {
    allowedDevOrigins: ["192.168.100.27"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "placehold.co",
        port: "",
        pathname: "/**",
      },
    ],
  },
};

module.exports = nextConfig;