import Link from 'next/link'
import { useTranslations, useLocale } from 'next-intl'
import { Phone, Mail, MapPin } from 'lucide-react'

const navGroups = [
  {
    label: 'Company',
    links: [
      { href: '/company-profile', label: 'Company Profile' },
      { href: '/corporate-governance', label: 'Corporate Governance' },
      { href: '/suppliers', label: 'Suppliers' },
      { href: '/corporate-culture', label: 'Corporate Culture' },
      { href: '/milestone', label: 'Milestone' },
      { href: '/sustainability', label: 'Sustainability' },
    ],
  },
  {
    label: 'Sails',
    links: [
      { href: '/sails', label: 'Custom Sails' },
      { href: '/sails/mainsail', label: 'Mainsail' },
      { href: '/sails/headsails', label: 'Headsails' },
      { href: '/sails/downwind', label: 'Downwind Sails' },
      { href: '/sails/3d-pura', label: '3D Pura Technology' },
      { href: '/sails/superyachts', label: 'Superyachts' },
    ],
  },
  {
    label: 'Support',
    links: [
      { href: '/service-repair', label: 'Service & Repair' },
      { href: '/orders-payment', label: 'Orders & Payment' },
      { href: '/shipping', label: 'Shipping' },
      { href: '/warranty', label: 'Warranty' },
      { href: '/contact', label: 'Contact' },
      { href: '/photos', label: 'Photos' },
    ],
  },
  {
    label: 'Legal',
    links: [
      { href: '/terms', label: 'Terms & Conditions' },
      { href: '/security-privacy', label: 'Security & Privacy' },
    ],
  },
]

export default function Footer() {
  const t = useTranslations('footer')
  const locale = useLocale()

  const localePath = (href: string) => (locale === 'en' ? href : `/${locale}${href}`)

  return (
    <footer className="bg-navy-950 text-white/70">
      <div className="mx-auto max-w-7xl px-4 lg:px-8 py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-5">
          {/* Brand + contact */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <span className="font-serif text-3xl font-bold text-white">WILFER</span>
              <p className="mt-1 text-xs font-sans font-semibold uppercase tracking-widest text-white/40">
                {t('tagline')}
              </p>
            </div>

            <div className="space-y-3 text-sm">
              <a href="tel:+8613310801825" className="flex items-start gap-2 hover:text-white transition-colors">
                <Phone size={14} className="mt-0.5 shrink-0 text-accent" />
                +86 133 1080 1825
              </a>
              <a href="mailto:Admin@wilfersail.com" className="flex items-start gap-2 hover:text-white transition-colors">
                <Mail size={14} className="mt-0.5 shrink-0 text-accent" />
                Admin@wilfersail.com
              </a>
              <a href="mailto:wilfersail@gmail.com" className="flex items-start gap-2 hover:text-white transition-colors">
                <Mail size={14} className="mt-0.5 shrink-0 text-accent" />
                wilfersail@gmail.com
              </a>
              <p className="flex items-start gap-2">
                <MapPin size={14} className="mt-0.5 shrink-0 text-accent" />
                <span>{t('address')}</span>
              </p>
            </div>

            <div className="border-t border-white/10 pt-6 space-y-1">
              <p className="text-xs font-semibold text-white/30 uppercase tracking-widest mb-2">{t('entities')}</p>
              <p className="text-xs">{t('entity1')}</p>
              <p className="text-xs">{t('entity2')}</p>
              <p className="text-xs">{t('entity3')}</p>
            </div>
          </div>

          {/* Nav groups */}
          <div className="grid grid-cols-2 gap-8 lg:col-span-3 lg:grid-cols-4">
            {navGroups.map((group) => (
              <div key={group.label}>
                <p className="mb-4 text-xs font-sans font-semibold uppercase tracking-widest text-white/30">
                  {group.label}
                </p>
                <ul className="space-y-2">
                  {group.links.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={localePath(l.href)}
                        className="text-sm hover:text-white transition-colors"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs">{t('copyright')}</p>
          <div className="flex items-center gap-4 text-xs">
            <Link href="/en" className="hover:text-white transition-colors">EN</Link>
            <Link href="/zh" className="hover:text-white transition-colors">简体中文</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
