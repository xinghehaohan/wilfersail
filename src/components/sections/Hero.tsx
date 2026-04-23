import Link from 'next/link'
import { useTranslations, useLocale } from 'next-intl'
import { ArrowRight } from 'lucide-react'

export default function Hero() {
  const t = useTranslations('home')
  const locale = useLocale()
  const localePath = (href: string) => (locale === 'en' ? href : `/${locale}${href}`)

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-navy">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10 bg-[url('/images/sail-texture.svg')] bg-cover bg-center" />

      {/* Diagonal accent */}
      <div className="absolute bottom-0 right-0 h-full w-1/3 bg-accent/5 skew-x-[-8deg] translate-x-1/4" />

      <div className="relative mx-auto max-w-7xl px-4 lg:px-8 pt-[var(--header-h)] text-center">
        <p className="section-label mb-6">Wilfer Sails Technology (Heyuan) Limited</p>
        <h1 className="font-serif text-5xl font-bold text-white md:text-7xl lg:text-8xl text-balance leading-[1.05] mb-6">
          {t('heroHeadline')}
        </h1>
        <p className="mx-auto max-w-xl text-lg text-white/70 mb-10 font-sans">
          {t('heroSub')}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href={localePath('/contact')} className="btn-primary">
            {t('heroCta')} <ArrowRight size={16} />
          </Link>
          <Link href={localePath('/sails')} className="btn-outline">
            {t('heroLearn')}
          </Link>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 gap-8 lg:grid-cols-4 border-t border-white/10 pt-12">
          {(
            [
              { value: 'stat1Value', label: 'stat1Label' },
              { value: 'stat2Value', label: 'stat2Label' },
              { value: 'stat3Value', label: 'stat3Label' },
              { value: 'stat4Value', label: 'stat4Label' },
            ] as const
          ).map(({ value, label }) => (
            <div key={value} className="text-center">
              <p className="font-serif text-4xl font-bold text-accent">{t(value)}</p>
              <p className="mt-1 text-xs font-sans font-semibold uppercase tracking-widest text-white/50">
                {t(label)}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30">
        <span className="text-xs font-sans uppercase tracking-widest">Scroll</span>
        <div className="h-8 w-px bg-white/20" />
      </div>
    </section>
  )
}
