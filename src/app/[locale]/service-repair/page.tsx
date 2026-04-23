import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Service & Repair',
  description: 'Sail inspections, repairs, cleaning, customisations, and consultations for OEM partners and customers across Mainland China, Hong Kong, and Taiwan.',
}

const services = [
  {
    title: 'Comprehensive Inspections',
    body: 'Our team of seasoned professionals conducts thorough evaluations of your sails, identifying wear, damage, or areas of concern. Early detection extends the life of your sail wardrobe significantly.',
  },
  {
    title: 'Expert Repairs',
    body: 'From minor panel repairs to full-scale structural rebuilds, our craftspeople bring factory-level precision to every repair job. Reinforced stitching, patch work, batten pocket replacement — we do it all.',
  },
  {
    title: 'Professional Cleaning',
    body: 'Saltwater residue, mould, and UV damage degrade sail performance and longevity. Regular professional cleaning — especially after bluewater passages — extends the functional life of every sail.',
  },
  {
    title: 'Customisations',
    body: 'Need a reef point added? Window repositioned? UV cover replaced? Our customisation service adapts existing sails to new rigs, changed requirements, or improved hardware.',
  },
  {
    title: 'Sail Consultations',
    body: 'Not sure which sail to buy or how to optimise your existing wardrobe? Our consultants provide sail plan reconfiguration advice, running-rigging optimisation, longevity tips, and trim guidance.',
  },
]

export default function ServiceRepairPage() {
  return (
    <div className="pt-[var(--header-h)]">
      <section className="bg-gradient-navy py-24 px-4">
        <div className="mx-auto max-w-4xl text-center">
          <p className="section-label mb-4">Aftercare</p>
          <h1 className="font-serif text-5xl font-bold text-white md:text-6xl mb-6">Service &amp; Repair</h1>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            Dedicated suite of services for OEM partners and customers across Mainland China, Hong Kong,
            and Taiwan. Your sails deserve expert care.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((s, i) => (
              <div key={s.title} className="border-t-2 border-accent pt-6">
                <p className="text-xs font-sans font-semibold uppercase tracking-widest text-accent mb-3">
                  {String(i + 1).padStart(2, '0')}
                </p>
                <h3 className="font-serif text-xl font-bold text-navy-900 mb-3">{s.title}</h3>
                <p className="text-sm text-slate-body leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-sail-cream">
        <div className="mx-auto max-w-4xl px-4 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-navy-900 mb-6">Why Regular Cleaning Matters</h2>
          <p className="text-slate-body leading-relaxed mb-4">
            Salt crystals act as micro-abrasives that accelerate fiber wear with every tack and gybe.
            UV radiation breaks down laminate adhesives and woven cloth over time. Biological growth
            (mould and algae) penetrates fabric and permanently stains sails.
          </p>
          <p className="text-slate-body leading-relaxed">
            A professionally cleaned and inspected sail at the end of each season lasts significantly
            longer than a neglected one. We recommend a full inspection and freshwater clean after every
            bluewater passage and at the start of every season.
          </p>
          <div className="mt-8">
            <Link href="/contact" className="btn-navy">Enquire About Service</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
