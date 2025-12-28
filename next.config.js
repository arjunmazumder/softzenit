/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true, // optional, route শেষে slash রাখে
  output: "export", // static export enable
  images: {
    unoptimized: true, // image optimization skip
  },
};

module.exports = nextConfig;
