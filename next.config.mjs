/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    unoptimized: true,
  },
  // Pages of the first version of the language that others may have linked to
  async redirects() {
    return [
      { source: "/workflow", destination: "/learn/how-it-works", permanent: true },
      { source: "/learn/declarative-3d", destination: "/learn/first-version", permanent: true },
      { source: "/learn/os-shell-and-ffi", destination: "/learn/quinland-panels", permanent: true },
    ];
  },
};

export default nextConfig;
