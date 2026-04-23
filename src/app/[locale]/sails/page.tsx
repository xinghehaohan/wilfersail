import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Custom Sails',
  description: 'Wilfer Sails — shaped to fit your needs. Cruising and racing sails built to your specification.',
}

const categories = [
  { title: 'Mainsails', href: '/sails/mainsail', body: 'Racing and cruising mainsails from full-batten offshore to square-top race sails.', tags: ['Racing', 'Cruising'] },
  { title: 'Headsails', href: '/sails/headsails', body: 'Racing jibs, cruising genoas, furling headsails, and storm jibs.', tags: ['Racing', 'Cruising'] },
  { title: 'Downwind Sails', href: '/sails/downwind', body: 'Asymmetric and symmetric spinnakers to maximise VMG downwind.', tags: ['Racing'] },
  { title: '3D Pura Technology', href: '/sails/3d-pura', body: '360° omnidirectional fiber matrix — the longest-lasting sail construction available.', tags: ['Technology'] },
  { title: 'Superyacht Sails', href: '/sails/superyachts', body: 'Grand-scale bespoke sails engineered for superyachts and megayachts.', tags: ['Superyacht'] },
]

export default function SailsPage() {
  return (
    <div className="pt-[var(--header-h)]">
      <section className="bg-gradient-navy py-24 px-4">
        <div className="mx-auto max-w-4xl text-center">
          <p className="section-label mb-4">Custom Sails</p>
          <h1 className="font-serif text-5xl font-bold text-white md:text-7xl mb-6">
            Shaped to Fit Your Needs
          </h1>
          <p className="text-lg text-white/70 max-w-2xl mx-auto mb-8">
            Every Wilfer sail is meticulously crafted to meet individual customer specifications —
            tailored to your boat and your sailing preferences.
          </p>
          <Link href="/contact" className="btn-primary">
            Request a Quote <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <p className="section-label mb-3">Maximize Your Performance</p>
          <h2 className="font-serif text-4xl font-bold text-navy-900 mb-12 md:text-5xl">Find Your Sails</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat) => (
              <Link
                key={cat.title}
                href={cat.href}
                className="group border border-navy-100 p-8 hover:border-accent hover:shadow-lg transition-all"
              >
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {cat.tags.map((tag) => (
                    <span key={tag} className="text-[10px] font-sans font-semibold uppercase tracking-widest text-accent">{tag}</span>
                  ))}
                </div>
                <h3 className="font-serif text-2xl font-bold text-navy-900 mb-3 group-hover:text-accent transition-colors">
                  {cat.title}
                </h3>
                <p className="text-slate-body text-sm leading-relaxed mb-4">{cat.body}</p>
                <span className="flex items-center gap-1 text-xs font-sans font-semibold uppercase tracking-widest text-accent">
                  Explore <ArrowRight size={12} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
