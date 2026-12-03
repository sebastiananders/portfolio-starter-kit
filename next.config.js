/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['via.placeholder.com'],
  },
  async rewrites() {
    return {
      // Temporary: serve the blog as the start page. Remove to bring back the home page.
      beforeFiles: [{ source: '/', destination: '/blog' }],
    }
  },
}

module.exports = nextConfig
