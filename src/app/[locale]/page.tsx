import type { Metadata } from 'next'
import { useTranslations, useLocale } from 'next-intl'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Hero from '@/components/sections/Hero'
import SailsFinder from '@/components/sections/SailsFinder'
import Timeline from '@/components/sections/Timeline'

export const metadata: Metadata = {
  title: 'Wilfer Sails — World\'s Leading Sailmaker OEM',
  description:
    'Asia\'s largest sail manufacturer. OEM precision for global sailmakers since 2004. 45,000 m² factory in Heyuan, Guangdong.',
}

function CtaBanner() {
  const t = useTranslations('home')
  const locale = useLocale()
  const localePath = (href: string) => (locale === 'en' ? href : `/${locale}${href}`)
  return (
    <section className="bg-accent py-16">
      <div className="mx-auto max-w-7xl px-4 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <h2 className="font-serif text-3xl font-bold text-white md:text-4xl text-balance">
          {t('ctaBanner')}
        </h2>
        <Link href={localePath('/contact')} className="btn-outline shrink-0">
          {t('ctaBannerBtn')} <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  )
}

function ValueProps() {
  const items = [
    {
      icon: '⚓',
      title: 'OEM Expertise',
      body: 'We manufacture exclusively for the world\'s leading sailmakers — your brand, our craftsmanship.',
    },
    {
      icon: '🏭',
      title: 'Scale & Precision',
      body: '45,000 m² factory with the capacity and quality control to deliver any order, any size.',
    },
    {
      icon: '🧵',
      title: 'Premium Materials',
      body: 'Sail cloth sourced exclusively from Challenge, Contender, and DP — the industry\'s best.',
    },
    {
      icon: '🌱',
      title: 'Sustainability',
      body: '60% renewable energy target by 2025. Carbon tracking since 2023. Built to last, built responsibly.',
    },
  ]
  return (
    <section className="py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-12 text-center">
          <p className="section-label mb-3">Why Wilfer</p>
          <h2 className="font-serif text-4xl font-bold text-navy-900 md:text-5xl">
            Built on Two Decades of Trust
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <div key={item.title} className="border-t-2 border-accent pt-6">
              <div className="text-3xl mb-4">{item.icon}</div>
              <h3 className="font-serif text-lg font-bold text-navy-900 mb-2">{item.title}</h3>
              <p className="text-sm text-slate-body leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <ValueProps />
      <SailsFinder />
      <CtaBanner />
      <Timeline />
    </>
  )
}
