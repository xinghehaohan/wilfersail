import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Downwind Sails — Spinnakers',
  description: 'Racing asymmetric and symmetric spinnakers from Wilfer Sails. Precision-cut for maximum VMG in any wind condition.',
}

export default function DownwindPage() {
  return (
    <div className="pt-[var(--header-h)]">
      <section className="bg-gradient-navy py-24 px-4">
        <div className="mx-auto max-w-4xl">
          <p className="section-label mb-4">Sails / Downwind</p>
          <h1 className="font-serif text-5xl font-bold text-white md:text-6xl mb-6">
            Wilfer Downwind Sails
          </h1>
          <p className="text-lg text-white/70 max-w-2xl">
            Maximize speed at any angle. Upgrade your sailing with Wilfer Sails' precision-cut spinnakers.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <p className="section-label mb-3">Race Sails</p>
          <h2 className="font-serif text-4xl font-bold text-navy-900 mb-4">Racing Spinnakers</h2>
          <p className="text-slate-body mb-12 max-w-2xl">
            Fly the perfect spinnaker and gain the winning edge. From Racing Asymmetric to Symmetric,
            our range suits any wind condition and course configuration.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-sail-cream p-10 border-t-4 border-accent">
              <h3 className="font-serif text-2xl font-bold text-navy-900 mb-4">Racing Asymmetric Spinnakers</h3>
              <p className="text-slate-body leading-relaxed mb-4">
                The modern choice for offshore and inshore racing. Asymmetric spinnakers offer superior
                VMG on a reach and ease of handling on gybes compared to traditional symmetrical designs.
                Ideal for IRC, PHRF, and sportboat racing.
              </p>
              <ul className="space-y-2 text-sm text-slate-body">
                <li className="flex items-start gap-2"><span className="text-accent mt-0.5">—</span> Optimised for reaching and close-reaching angles</li>
                <li className="flex items-start gap-2"><span className="text-accent mt-0.5">—</span> Available in A1 (light air), A2 (all-round) and A3 (heavy) cuts</li>
                <li className="flex items-start gap-2"><span className="text-accent mt-0.5">—</span> Optional sock or snuffer for easy drop</li>
              </ul>
            </div>
            <div className="bg-sail-cream p-10 border-t-4 border-navy-600">
              <h3 className="font-serif text-2xl font-bold text-navy-900 mb-4">Racing Symmetric Spinnakers</h3>
              <p className="text-slate-body leading-relaxed mb-4">
                The traditional downwind powerhouse for offshore racing and ocean passages. Symmetric
                spinnakers maximise sail area when running deep and are the choice for many offshore
                one-design and rating classes.
              </p>
              <ul className="space-y-2 text-sm text-slate-body">
                <li className="flex items-start gap-2"><span className="text-accent mt-0.5">—</span> Optimised for dead-downwind and broad reaching</li>
                <li className="flex items-start gap-2"><span className="text-accent mt-0.5">—</span> Full range from drifter weight to heavy-air designs</li>
                <li className="flex items-start gap-2"><span className="text-accent mt-0.5">—</span> Pole and deck-sweeper variants available</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-accent">
        <div className="mx-auto max-w-7xl px-4 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="font-serif text-2xl font-bold text-white">Specify your winning spinnaker.</p>
          <Link href="/contact" className="btn-outline">Request a Quote <ArrowRight size={16} /></Link>
        </div>
      </section>
    </div>
  )
}
