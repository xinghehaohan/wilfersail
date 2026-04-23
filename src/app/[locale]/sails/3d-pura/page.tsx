import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: '3D Pura Technology',
  description: '360° omnidirectional high-strength fiber matrix — Wilfer\'s proprietary sail construction for unmatched durability in harsh marine environments.',
}

const features = [
  { title: '360° Omnidirectional Fibers', body: 'Traditional sail construction aligns fibers in a limited number of load paths. 3D Pura wraps high-strength fibers in every direction, so the sail handles multi-directional stress without compromise.' },
  { title: 'Interwoven Fiber Matrix', body: 'The interwoven construction resists delamination and wear, maintaining sail shape through thousands of hours of use — in conditions that destroy conventional laminates.' },
  { title: 'Marine Durability', body: 'Built for the harshest marine environments. 3D Pura sails outlast traditional constructions in UV, salt, and mechanical wear — reducing the total cost of ownership for serious sailors.' },
  { title: 'Premium Structural Materials', body: 'Paired with premium structural materials from our partner suppliers, 3D Pura delivers the longest-lasting performance available in the market today.' },
]

export default function ThreeDPuraPage() {
  return (
    <div className="pt-[var(--header-h)]">
      <section className="bg-gradient-navy py-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 bg-[radial-gradient(circle_at_30%_50%,_var(--tw-gradient-stops))] from-accent to-transparent" />
        <div className="relative mx-auto max-w-4xl text-center">
          <p className="section-label mb-4">Proprietary Technology</p>
          <h1 className="font-serif text-5xl font-bold text-white md:text-7xl mb-6">3D Pura Technology</h1>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            360° omnidirectional high-strength fibers. The interwoven matrix that outlasts everything else.
          </p>
        </div>
      </section>

      {/* Main description */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="section-label mb-3">How It Works</p>
            <h2 className="font-serif text-4xl font-bold text-navy-900 mb-6">
              A Fundamentally Different Construction
            </h2>
            <p className="text-slate-body leading-relaxed mb-4">
              3D Pura features 360° omnidirectional high-strength fibers, paired with premium structural
              materials for the longest-lasting performance available in the sail industry.
            </p>
            <p className="text-slate-body leading-relaxed">
              The interwoven fiber matrix resists wear, tear, and multi-directional stress, ensuring
              exceptional durability that outlasts traditional sails in harsh marine environments.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {['360°', 'Multi-axis', 'Marine grade', 'Long-lasting'].map((label) => (
              <div key={label} className="bg-navy-900 p-6 text-center">
                <p className="font-serif text-2xl font-bold text-accent">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-sail-cream">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <p className="section-label mb-3">Features</p>
          <h2 className="font-serif text-4xl font-bold text-navy-900 mb-12">What Sets 3D Pura Apart</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((f) => (
              <div key={f.title} className="bg-white p-8">
                <div className="w-2 h-8 bg-accent mb-4" />
                <h3 className="font-serif text-xl font-bold text-navy-900 mb-3">{f.title}</h3>
                <p className="text-slate-body text-sm leading-relaxed">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-navy-900">
        <div className="mx-auto max-w-7xl px-4 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="font-serif text-2xl font-bold text-white">Specify a 3D Pura sail for your programme.</p>
          <Link href="/contact" className="btn-primary">Request a Quote <ArrowRight size={16} /></Link>
        </div>
      </section>
    </div>
  )
}
