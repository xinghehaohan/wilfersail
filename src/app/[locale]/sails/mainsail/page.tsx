import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Mainsails',
  description: 'Racing and cruising mainsails from Wilfer Sails — square-top race sails, full-batten cruising mains, in-mast roller furling, and more.',
}

const products = [
  { title: 'Racing Mainsail', tags: ['Racing', 'Monohull'], body: 'Optimised for maximum power and minimum weight on the racecourse.' },
  { title: 'Square Top Racing Mainsail', tags: ['Racing', 'Performance'], body: 'Larger roach area for greater sail area aloft — the choice of top performance programmes.' },
  { title: 'Cruising Mainsail', tags: ['Cruising'], body: 'Durable, easy-handling construction for offshore and bluewater passages.' },
  { title: 'Full Batten Cruising Mainsail', tags: ['Cruising'], body: 'Full battens for superior shape retention and reduced flogging at the mooring.' },
  { title: 'High Roach Cruising Mainsail', tags: ['Cruising', 'Performance'], body: 'More sail area than standard cruising mains for cruisers who like to move.' },
  { title: 'In-Mast Roller Furling Mainsail', tags: ['Cruising', 'Shorthanded'], body: 'Ease of handling for short-handed offshore sailing — furls away in seconds.' },
  { title: 'In-Mast Roller Furling (No Battens)', tags: ['Cruising', 'Shorthanded'], body: 'No-batten variant for smooth furling in any conditions.' },
]

export default function MainsailPage() {
  return (
    <div className="pt-[var(--header-h)]">
      <section className="bg-gradient-navy py-24 px-4">
        <div className="mx-auto max-w-4xl">
          <p className="section-label mb-4">Sails / Mainsail</p>
          <h1 className="font-serif text-5xl font-bold text-white md:text-6xl mb-6">Wilfer Mainsails</h1>
          <p className="text-lg text-white/70 max-w-2xl">
            Get ahead of the pack with Wilfer Sails' specialised racing mainsails, or choose the
            confidence of a cruising main built for offshore endurance.
          </p>
        </div>
      </section>

      {/* Racing */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="mb-10">
            <p className="section-label mb-2">Race Sails</p>
            <h2 className="font-serif text-3xl font-bold text-navy-900">The Power to Win</h2>
            <p className="mt-3 text-slate-body max-w-2xl">
              Crafted for competitive sailors, our racing mainsails provide unmatched power and control.
              Engineered using advanced technology, they're lightweight, durable, and boast superior
              aerodynamics.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
        </div>
      </section>

      {/* Cruising */}
      <section className="py-16 bg-sail-cream">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="mb-10">
            <p className="section-label mb-2">Cruising Sails</p>
            <h2 className="font-serif text-3xl font-bold text-navy-900">Built for the Long Passage</h2>
            <p className="mt-3 text-slate-body max-w-2xl">
              From weekend coastal sailors to bluewater circumnavigators, our cruising mainsails deliver
              the durability, handling ease, and long-term value that offshore sailing demands.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.slice(2).map((p) => (
              <div key={p.title} className="bg-white p-6 border-t-2 border-navy-200">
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
          <p className="font-serif text-2xl font-bold text-white">Ready to order your custom mainsail?</p>
          <Link href="/contact" className="btn-outline">Request a Quote <ArrowRight size={16} /></Link>
        </div>
      </section>
    </div>
  )
}
