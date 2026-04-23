import createNextIntlPlugin from 'next-intl/plugin'

const withNextIntl = createNextIntlPlugin('./src/i18n.ts')

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'eznowztnl5cs88-pic7.eznetonline.com' },
      { protocol: 'https', hostname: 'static.eznetonline.com' },
      { protocol: 'https', hostname: 'www.wilfersail.com' },
    ],
  },
  async redirects() {
    return [
      { source: '/secruityprivacy', destination: '/security-privacy', permanent: true },
    ]
  },
}

export default withNextIntl(nextConfig)
