import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Corporate Culture',
  description: 'Our objective, core values, and guiding principles at Wilfer Sails — customers, employees, integrity, and innovation.',
}

const values = [
  {
    title: 'Customers',
    body: 'With a focus on consumer experience, we firmly believe that continuous value creation for customers is the cornerstone for personal fulfilment and the foundation of our business.',
  },
  {
    title: 'Employees',
    body: 'Our people are our competitive advantage. We invest in skills, safety, and wellbeing to attract and retain the craftspeople who build every sail.',
  },
  {
    title: 'Integrity',
    body: 'We honour commitments. From delivery windows to material specifications, every promise to an OEM partner or end customer is a promise we keep.',
  },
  {
    title: 'Innovation',
    body: 'We never stop improving — from 3D Pura Technology to renewable energy adoption. Standing still means falling behind.',
  },
]

export default function CorporateCulturePage() {
  return (
    <div className="pt-[var(--header-h)]">
      <section className="bg-gradient-navy py-24 px-4">
        <div className="mx-auto max-w-4xl text-center">
          <p className="section-label mb-4">Our DNA</p>
          <h1 className="font-serif text-5xl font-bold text-white md:text-6xl">Corporate Culture</h1>
        </div>
      </section>

      {/* Objective */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-4xl px-4 lg:px-8 text-center">
          <p className="section-label mb-4">Our Objective</p>
          <p className="font-serif text-3xl font-bold text-navy-900 leading-snug">
            "Ensure that Wilfer Sails becomes a recognised name among sailing enthusiasts globally."
          </p>
        </div>
      </section>

      {/* Core values */}
      <section className="py-20 bg-sail-cream">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <p className="section-label mb-3">Our Core Values</p>
          <h2 className="font-serif text-4xl font-bold text-navy-900 mb-12 md:text-5xl">
            Our Principle
          </h2>
          <p className="text-lg text-slate-body mb-12 max-w-2xl">
            Prioritising Customers, Valuing Employees, Operating with Integrity, and Driving Innovation.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v, i) => (
              <div key={v.title} className="bg-white p-8">
                <div className="w-10 h-10 bg-accent flex items-center justify-center text-white font-bold font-sans mb-4">
                  {i + 1}
                </div>
                <h3 className="font-serif text-xl font-bold text-navy-900 mb-3">{v.title}</h3>
                <p className="text-sm text-slate-body leading-relaxed">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
