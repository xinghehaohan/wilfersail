import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Headsails',
  description: 'Racing jibs, cruising genoas, furling headsails and storm jibs from Wilfer Sails.',
}

const products = [
  { title: 'Racing Jib', tags: ['Racing'], body: 'Precision-cut non-overlapping jib for one-design and IRC racing.' },
  { title: 'Racing Genoa', tags: ['Racing', 'Offshore'], body: 'High-aspect overlapping genoa for light-air IRC optimisation.' },
  { title: 'Furling Headsail with UV Cover', tags: ['Cruising'], body: 'Robust furling genoa with integrated UV sacrificial panel for extended coastal life.' },
  { title: 'Hanks Headsail with Battens', tags: ['Cruising', 'Offshore'], body: 'Traditional hank-on with optional battens for superior shape in the offshore environment.' },
  { title: 'Storm Jib', tags: ['Safety', 'Offshore'], body: 'Heavy-weather storm jib built to ISO standard for certified offshore passagemaking.' },
]

export default function HeadsailsPage() {
  return (
    <div className="pt-[var(--header-h)]">
      <section className="bg-gradient-navy py-24 px-4">
        <div className="mx-auto max-w-4xl">
          <p className="section-label mb-4">Sails / Headsails</p>
          <h1 className="font-serif text-5xl font-bold text-white md:text-6xl mb-6">Wilfer Headsails</h1>
          <p className="text-lg text-white/70 max-w-2xl">
            Unleash unmatched speed and performance with our racing headsails, or choose the durability
            of a cruising furler built for years offshore.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="mb-8">
            <p className="section-label mb-2">The Power to Win</p>
            <h2 className="font-serif text-3xl font-bold text-navy-900">Racing Headsails</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            {products.slice(0, 2).map((p) => (
              <div key={p.title} className="bg-sail-cream p-8 border-t-4 border-accent">
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {p.tags.map((t) => <span key={t} className="text-[10px] font-sans font-semibold uppercase tracking-widest text-accent">{t}</span>)}
                </div>
                <h3 className="font-serif text-xl font-bold text-navy-900 mb-2">{p.title}</h3>
                <p className="text-sm text-slate-body">{p.body}</p>
              </div>
            ))}
          </div>

          <div className="mb-8">
            <p className="section-label mb-2">Offshore Ready</p>
            <h2 className="font-serif text-3xl font-bold text-navy-900">Cruising Headsails</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {products.slice(2).map((p) => (
              <div key={p.title} className="bg-sail-cream p-6 border-t-2 border-navy-200">
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {p.tags.map((t) => <span key={t} className="text-[10px] font-sans font-semibold uppercase tracking-widest text-navy-400">{t}</span>)}
                </div>
                <h3 className="font-serif text-lg font-bold text-navy-900 mb-2">{p.title}</h3>
                <p className="text-sm text-slate-body">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-accent">
        <div className="mx-auto max-w-7xl px-4 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="font-serif text-2xl font-bold text-white">Specify your custom headsail today.</p>
          <Link href="/contact" className="btn-outline">Request a Quote <ArrowRight size={16} /></Link>
        </div>
      </section>
    </div>
  )
}
