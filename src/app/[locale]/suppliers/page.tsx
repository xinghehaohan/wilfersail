import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Suppliers',
  description: 'Wilfer Sails sources sail cloth exclusively from Challenge, Contender, and DP — three of the world\'s most respected sail fabric manufacturers.',
}

const suppliers = [
  {
    name: 'Challenge Sailcloth',
    description:
      'Challenge has been a benchmark in performance sailcloth for decades. Their woven and laminate fabrics are specified by top race teams and offshore sailors globally. Wilfer partners with Challenge for high-performance racing laminates and cruising fabrics where longevity is paramount.',
    tags: ['Racing Laminates', 'Cruising Cloth', 'Woven Polyester'],
  },
  {
    name: 'Contender Sailcloth',
    description:
      'Contender\'s reputation for consistent quality and innovation makes them a cornerstone supplier for our production lines. Their range spans from entry-level wovens to advanced laminate constructions, giving Wilfer the flexibility to meet every OEM specification.',
    tags: ['Woven Fabrics', 'Laminates', 'Technical Cloth'],
  },
  {
    name: 'DP Sailcloth',
    description:
      'DP\'s cutting-edge materials form the foundation of our 3D Pura Technology line. Their advanced structural fabrics enable the 360° omnidirectional fiber constructions that give 3D Pura sails their exceptional durability in the harshest marine environments.',
    tags: ['Advanced Laminates', '3D Construction', 'High-Modulus Fibers'],
  },
]

export default function SuppliersPage() {
  return (
    <div className="pt-[var(--header-h)]">
      <section className="bg-gradient-navy py-24 px-4">
        <div className="mx-auto max-w-4xl text-center">
          <p className="section-label mb-4">Materials</p>
          <h1 className="font-serif text-5xl font-bold text-white md:text-6xl">Our Suppliers</h1>
          <p className="mt-6 text-lg text-white/70 max-w-xl mx-auto">
            We source exclusively from the world's three leading sail cloth manufacturers.
            The sail starts with the fabric.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 lg:px-8 space-y-12">
          {suppliers.map((s, i) => (
            <div
              key={s.name}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
            >
              <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                <p className="section-label mb-3">Premium Supplier</p>
                <h2 className="font-serif text-3xl font-bold text-navy-900 mb-4">{s.name}</h2>
                <p className="text-slate-body leading-relaxed mb-6">{s.description}</p>
                <div className="flex flex-wrap gap-2">
                  {s.tags.map((tag) => (
                    <span key={tag} className="border border-navy-200 px-3 py-1 text-xs font-sans font-semibold uppercase tracking-widest text-navy-700">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className={`bg-sail-cream h-64 flex items-center justify-center ${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                <p className="font-serif text-5xl font-bold text-navy-200">{s.name.split(' ')[0]}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
