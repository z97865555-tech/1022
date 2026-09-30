/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [{ source: "/", destination: "/park/index.html", permanent: false }];
  },
};

export default nextConfig;
