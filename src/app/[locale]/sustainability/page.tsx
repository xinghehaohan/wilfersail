import type { Metadata } from 'next'
import StatCounter from '@/components/sections/StatCounter'

export const metadata: Metadata = {
  title: 'Sustainability',
  description: '60% renewable energy target by 2025, carbon tracking since 2023, and responsible product innovation at Wilfer Sails.',
}

const pillars = [
  {
    label: 'Pillar 1',
    title: 'Reduce Emissions From Our Operations',
    body: [
      'Wilfer Sails is dedicated to curbing its carbon impact. Beginning in 2023, we are meticulously quantifying both direct and indirect carbon emissions stemming from our operations. This data empowers us to curtail our carbon footprint tactically.',
      'Where feasible, we are steadfast in procuring renewable energy tariffs and amplifying our on-site renewable energy production. Our target: 60% renewable energy by 2025.',
    ],
    stat: { value: 60, suffix: '%', label: 'Renewable Energy Target by 2025' },
    started: '2023',
  },
  {
    label: 'Pillar 2',
    title: 'Responsible Product Innovation',
    body: [
      'Since 2022, we have been systematically evaluating eco materials and low-impact manufacturing processes across our full product range. Responsible innovation means building sails that last longer — reducing waste at the end of product life.',
      'Our 3D Pura Technology is the clearest expression of this philosophy: a construction designed for exceptional longevity, so fewer sails end up in landfill.',
    ],
    stat: { value: 2022, suffix: '', label: 'Year Eco-Materials Programme Launched' },
    started: '2022',
  },
  {
    label: 'Pillar 3',
    title: 'UN Sustainable Development Goals',
    body: [
      'Wilfer Sails aligns its sustainability strategy with the United Nations Sustainable Development Goals. We focus particularly on SDG 9 (Industry, Innovation and Infrastructure), SDG 12 (Responsible Consumption and Production), and SDG 13 (Climate Action).',
    ],
    stat: { value: 3, suffix: ' SDGs', label: 'Primary UN Goals Targeted' },
    started: '2022',
  },
]

export default function SustainabilityPage() {
  return (
    <div className="pt-[var(--header-h)]">
      <section className="bg-gradient-navy py-24 px-4">
        <div className="mx-auto max-w-4xl text-center">
          <p className="section-label mb-4">Environment</p>
          <h1 className="font-serif text-5xl font-bold text-white md:text-6xl mb-6">Sustainability</h1>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            Building the world's best sails and a better planet. Our three-pillar sustainability
            commitment covers emissions, materials, and global development goals.
          </p>
        </div>
      </section>

      {/* Stat strip */}
      <section className="bg-navy-900 py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((p) => (
            <StatCounter key={p.label} value={p.stat.value} suffix={p.stat.suffix} label={p.stat.label} />
          ))}
        </div>
      </section>

      {/* Pillars */}
      {pillars.map((pillar, i) => (
        <section key={pillar.label} className={`py-20 ${i % 2 === 0 ? 'bg-white' : 'bg-sail-cream'}`}>
          <div className="mx-auto max-w-7xl px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
              <p className="section-label mb-3">{pillar.label}</p>
              <h2 className="font-serif text-3xl font-bold text-navy-900 mb-6">{pillar.title}</h2>
              {pillar.body.map((para, j) => (
                <p key={j} className="text-slate-body leading-relaxed mb-4">{para}</p>
              ))}
            </div>
            <div className={`flex items-center justify-center bg-navy-900 h-64 ${i % 2 === 1 ? 'lg:order-1' : ''}`}>
              <div className="text-center">
                <p className="font-serif text-6xl font-bold text-accent">{pillar.stat.value}{pillar.stat.suffix}</p>
                <p className="text-xs font-sans font-semibold uppercase tracking-widest text-white/60 mt-2 max-w-[180px] mx-auto">{pillar.stat.label}</p>
              </div>
            </div>
          </div>
        </section>
      ))}
    </div>
  )
}
