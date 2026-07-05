// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: [
    // ton IP locale affichée par `next dev` (ex: "192.168.1.42:3000")
    "192.168.1.23",
    "92.168.1.23:3000",
    // ngrok change de sous-domaine à chaque session ; autorise le wildcard
    "*.ngrok-free.dev",
  ],
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.credly.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

module.exports = nextConfig;