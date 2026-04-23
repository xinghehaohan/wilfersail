import type { Metadata } from 'next'
import Timeline from '@/components/sections/Timeline'

export const metadata: Metadata = {
  title: 'Milestone',
  description: 'The Wilfer Sails story — key milestones from our founding in 2004 to Asia\'s largest sail manufacturing campus.',
}

export default function MilestonePage() {
  return (
    <div className="pt-[var(--header-h)]">
      <section className="bg-gradient-navy py-24 px-4">
        <div className="mx-auto max-w-4xl text-center">
          <p className="section-label mb-4">Our History</p>
          <h1 className="font-serif text-5xl font-bold text-white md:text-6xl">Milestone</h1>
          <p className="mt-6 text-lg text-white/70 max-w-xl mx-auto">
            Two decades of craftsmanship, growth, and innovation — from a single factory floor in
            Heyuan to Asia's largest sail manufacturing campus.
          </p>
        </div>
      </section>
      <Timeline />
      <section className="py-12 bg-sail-cream">
        <div className="mx-auto max-w-4xl px-4 lg:px-8 text-center">
          <p className="text-sm text-slate-body/60 italic">
            {/* TODO: Request full milestone list from client and update the Timeline component */}
            Timeline entries are representative. Contact us for the full company history.
          </p>
        </div>
      </section>
    </div>
  )
}
