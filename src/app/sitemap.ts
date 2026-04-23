import type { MetadataRoute } from 'next'

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.wilfersail.com'

const routes = [
  '/',
  '/company-profile',
  '/corporate-governance',
  '/suppliers',
  '/corporate-culture',
  '/sails',
  '/sails/mainsail',
  '/sails/headsails',
  '/sails/downwind',
  '/sails/3d-pura',
  '/sails/superyachts',
  '/milestone',
  '/photos',
  '/sustainability',
  '/contact',
  '/service-repair',
  '/orders-payment',
  '/shipping',
  '/warranty',
  '/terms',
  '/security-privacy',
]

export default function sitemap(): MetadataRoute.Sitemap {
  const locales = ['en', 'zh']
  const entries: MetadataRoute.Sitemap = []

  for (const route of routes) {
    for (const locale of locales) {
      const url = locale === 'en' ? `${BASE}${route}` : `${BASE}/${locale}${route}`
      entries.push({ url, lastModified: new Date(), changeFrequency: 'monthly', priority: route === '/' ? 1 : 0.7 })
    }
  }

  return entries
}
