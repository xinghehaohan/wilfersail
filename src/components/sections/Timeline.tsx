const milestones = [
  { year: '2004', title: 'Founded', body: 'Bifa Peng establishes Wilfer Sails in Heyuan, Guangdong, pioneering OEM sail manufacturing in Asia.' },
  { year: '2006', title: 'First OEM Contract', body: 'First major international OEM partnership signed, setting the template for global sailmaker relationships.' },
  { year: '2010', title: 'Factory Expansion', body: 'Factory expands to 20,000 m², doubling production capacity to meet rising OEM demand.' },
  { year: '2015', title: '45,000 m² Campus', body: 'New Zicheng Industrial Park facility opens — Asia\'s largest sail manufacturing campus.' },
  { year: '2019', title: '3D Pura Launch', body: 'Proprietary 3D Pura Technology launched — 360° omnidirectional fiber construction for elite racing.' },
  { year: '2022', title: 'Sustainability Commitment', body: 'Eco materials initiative launched; responsible product innovation programme established.' },
  { year: '2023', title: 'Carbon Tracking', body: 'Full carbon-emissions audit begins across direct and indirect operations; renewable-energy target set at 60% by 2025.' },
  // TODO: Add client-provided milestones here
]

export default function Timeline() {
  return (
    <section className="py-24 bg-navy-900 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <p className="section-label mb-3">Our Journey</p>
        <h2 className="font-serif text-4xl font-bold text-white mb-16 md:text-5xl">A Legacy of Craftsmanship</h2>

        {/* Horizontal scroll on mobile, 2-col on desktop */}
        <div className="relative">
          <div className="absolute top-6 left-0 right-0 h-px bg-white/10 hidden md:block" />
          <div className="flex md:grid md:grid-cols-4 gap-8 overflow-x-auto pb-4 md:overflow-x-visible md:pb-0">
            {milestones.map((m, i) => (
              <div key={m.year} className="min-w-[240px] md:min-w-0 relative">
                <div className="hidden md:block absolute -top-1.5 left-0 h-3 w-3 rounded-full bg-accent" />
                <div className="md:pt-8">
                  <p className="font-serif text-3xl font-bold text-accent mb-1">{m.year}</p>
                  <p className="text-sm font-sans font-semibold text-white mb-2">{m.title}</p>
                  <p className="text-sm text-white/60 leading-relaxed">{m.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
