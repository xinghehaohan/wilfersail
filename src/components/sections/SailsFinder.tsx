import Link from 'next/link'
import { useLocale } from 'next-intl'
import { ArrowRight } from 'lucide-react'

const sails = [
  {
    title: 'Racing Mainsails',
    tags: ['Racing', 'Monohull'],
    href: '/sails/mainsail',
    description: 'Lightweight, aerodynamic, engineered for competition.',
    accent: 'bg-accent',
  },
  {
    title: 'Cruising Mainsails',
    tags: ['Cruising', 'Monohull', 'Multihull'],
    href: '/sails/mainsail',
    description: 'Durable, easy-handling sails for offshore passages.',
    accent: 'bg-navy-700',
  },
  {
    title: 'Headsails',
    tags: ['Cruising', 'Racing'],
    href: '/sails/headsails',
    description: 'Jibs, genoas and furling headsails to suit every boat.',
    accent: 'bg-navy-600',
  },
  {
    title: 'Downwind Sails',
    tags: ['Racing', 'Monohull'],
    href: '/sails/downwind',
    description: 'Asymmetric and symmetric spinnakers for maximum VMG.',
    accent: 'bg-navy-800',
  },
  {
    title: '3D Pura Technology',
    tags: ['Technology', 'Racing'],
    href: '/sails/3d-pura',
    description: '360° omnidirectional fibers for unmatched longevity.',
    accent: 'bg-accent-dark',
  },
  {
    title: 'Superyacht Sails',
    tags: ['Cruising', 'Superyacht'],
    href: '/sails/superyachts',
    description: 'Bespoke grand-scale sails built to your specification.',
    accent: 'bg-navy-900',
  },
]

const allTags = ['Cruising', 'Racing', 'Technology', 'Monohull', 'Multihull', 'Superyacht']

export default function SailsFinder() {
  const locale = useLocale()
  const localePath = (href: string) => (locale === 'en' ? href : `/${locale}${href}`)

  return (
    <section className="py-24 bg-sail-cream">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <p className="section-label mb-3">Our Products</p>
            <h2 className="font-serif text-4xl font-bold text-navy-900 md:text-5xl">Find Your Sails</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {allTags.map((tag) => (
              <span
                key={tag}
                className="rounded-none border border-navy-200 px-3 py-1 text-xs font-sans font-semibold uppercase tracking-widest text-navy-700 cursor-pointer hover:bg-navy-900 hover:text-white hover:border-navy-900 transition-colors"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {sails.map((sail) => (
            <Link
              key={sail.title}
              href={localePath(sail.href)}
              className="group relative overflow-hidden bg-white shadow-sm hover:shadow-lg transition-shadow"
            >
              <div className={`h-1.5 w-full ${sail.accent}`} />
              <div className="p-6">
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {sail.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-sans font-semibold uppercase tracking-widest text-accent"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="font-serif text-xl font-bold text-navy-900 mb-2 group-hover:text-accent transition-colors">
                  {sail.title}
                </h3>
                <p className="text-sm text-slate-body">{sail.description}</p>
                <div className="mt-4 flex items-center gap-1 text-xs font-sans font-semibold uppercase tracking-widest text-accent opacity-0 group-hover:opacity-100 transition-opacity">
                  View Details <ArrowRight size={12} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
