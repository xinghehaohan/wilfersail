'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useLocale, useTranslations } from 'next-intl'
import { Menu, X } from 'lucide-react'
import PortalModal from '@/components/layout/PortalModal'

const sailsLinks = [
  { key: 'mainsail', href: '/sails/mainsail' },
  { key: 'headsails', href: '/sails/headsails' },
  { key: 'downwind', href: '/sails/downwind' },
  { key: '3dPura', href: '/sails/3d-pura' },
  { key: 'superyachts', href: '/sails/superyachts' },
]

const companyLinks = [
  { key: 'companyProfile', href: '/company-profile' },
  { key: 'corporateGovernance', href: '/corporate-governance' },
  { key: 'suppliers', href: '/suppliers' },
  { key: 'corporateCulture', href: '/corporate-culture' },
]

export default function Header() {
  const t = useTranslations('nav')
  const locale = useLocale()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [portalOpen, setPortalOpen] = useState(false)
  const [megaOpen, setMegaOpen] = useState<'sails' | 'company' | null>(null)

  const otherLocale = locale === 'en' ? 'zh' : 'en'
  const otherLocaleLabel = locale === 'en' ? '简体中文' : 'EN'

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const localePath = (href: string) =>
    locale === 'en' ? href : `/${locale}${href}`

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled || mobileOpen
            ? 'bg-navy-900 shadow-lg'
            : 'bg-navy-900/80 backdrop-blur-md'
        }`}
        style={{ height: 'var(--header-h)' }}
      >
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 lg:px-8">
          {/* Logo */}
          <Link href={localePath('/')} className="flex items-center gap-3 group">
            <span className="font-serif text-2xl font-bold tracking-tight text-white group-hover:text-accent transition-colors">
              WILFER
            </span>
            <span className="hidden text-xs font-sans font-semibold uppercase tracking-[0.15em] text-white/60 sm:block">
              Sails
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-6 lg:flex">
            {/* Company mega */}
            <button
              onMouseEnter={() => setMegaOpen('company')}
              onMouseLeave={() => setMegaOpen(null)}
              className="relative text-sm font-sans font-semibold uppercase tracking-widest text-white/80 hover:text-white transition-colors"
            >
              {t('company')}
              {megaOpen === 'company' && (
                <div
                  className="absolute left-0 top-full mt-0 w-56 bg-navy-900 py-3 shadow-xl"
                  onMouseEnter={() => setMegaOpen('company')}
                  onMouseLeave={() => setMegaOpen(null)}
                >
                  {companyLinks.map((l) => (
                    <Link
                      key={l.key}
                      href={localePath(l.href)}
                      className="block px-5 py-2 text-sm text-white/70 hover:text-white hover:bg-navy-800 transition-colors"
                    >
                      {t(l.key as Parameters<typeof t>[0])}
                    </Link>
                  ))}
                </div>
              )}
            </button>

            {/* Sails mega */}
            <button
              onMouseEnter={() => setMegaOpen('sails')}
              onMouseLeave={() => setMegaOpen(null)}
              className="relative text-sm font-sans font-semibold uppercase tracking-widest text-white/80 hover:text-white transition-colors"
            >
              {t('sails')}
              {megaOpen === 'sails' && (
                <div
                  className="absolute left-0 top-full mt-0 w-56 bg-navy-900 py-3 shadow-xl"
                  onMouseEnter={() => setMegaOpen('sails')}
                  onMouseLeave={() => setMegaOpen(null)}
                >
                  <Link
                    href={localePath('/sails')}
                    className="block px-5 py-2 text-sm text-accent font-semibold hover:bg-navy-800 transition-colors"
                  >
                    {t('sails')} Overview
                  </Link>
                  {sailsLinks.map((l) => (
                    <Link
                      key={l.key}
                      href={localePath(l.href)}
                      className="block px-5 py-2 text-sm text-white/70 hover:text-white hover:bg-navy-800 transition-colors"
                    >
                      {t(l.key as Parameters<typeof t>[0])}
                    </Link>
                  ))}
                </div>
              )}
            </button>

            <Link
              href={localePath('/sustainability')}
              className="text-sm font-sans font-semibold uppercase tracking-widest text-white/80 hover:text-white transition-colors"
            >
              {t('sustainability')}
            </Link>

            <Link
              href={localePath('/contact')}
              className="text-sm font-sans font-semibold uppercase tracking-widest text-white/80 hover:text-white transition-colors"
            >
              {t('contact')}
            </Link>
          </nav>

          {/* Right actions */}
          <div className="hidden items-center gap-3 lg:flex">
            <Link href={`/${otherLocale}`} className="text-xs font-sans font-semibold text-white/50 hover:text-white transition-colors uppercase tracking-widest">
              {otherLocaleLabel}
            </Link>
            <button
              onClick={() => setPortalOpen(true)}
              className="text-xs font-sans font-semibold uppercase tracking-widest text-white/50 hover:text-white transition-colors border-l border-white/20 pl-3"
            >
              {t('partnerPortal')}
            </button>
            <Link href={localePath('/contact')} className="btn-primary text-xs">
              {t('requestQuote')}
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="text-white lg:hidden"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="bg-navy-900 border-t border-white/10 px-4 pb-6 lg:hidden">
            <div className="pt-4 space-y-1">
              {companyLinks.map((l) => (
                <Link
                  key={l.key}
                  href={localePath(l.href)}
                  onClick={() => setMobileOpen(false)}
                  className="block py-2 text-sm text-white/70 hover:text-white font-sans"
                >
                  {t(l.key as Parameters<typeof t>[0])}
                </Link>
              ))}
              <div className="border-t border-white/10 pt-2 mt-2">
                {sailsLinks.map((l) => (
                  <Link
                    key={l.key}
                    href={localePath(l.href)}
                    onClick={() => setMobileOpen(false)}
                    className="block py-2 text-sm text-white/70 hover:text-white font-sans"
                  >
                    {t(l.key as Parameters<typeof t>[0])}
                  </Link>
                ))}
              </div>
              <div className="border-t border-white/10 pt-2 mt-2 space-y-1">
                <Link href={localePath('/sustainability')} onClick={() => setMobileOpen(false)} className="block py-2 text-sm text-white/70 hover:text-white font-sans">{t('sustainability')}</Link>
                <Link href={localePath('/contact')} onClick={() => setMobileOpen(false)} className="block py-2 text-sm text-white/70 hover:text-white font-sans">{t('contact')}</Link>
              </div>
              <div className="pt-4">
                <Link href={localePath('/contact')} className="btn-primary w-full justify-center text-xs">
                  {t('requestQuote')}
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      <PortalModal open={portalOpen} onClose={() => setPortalOpen(false)} />
    </>
  )
}
