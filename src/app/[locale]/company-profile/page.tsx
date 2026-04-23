import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Company Profile',
  description:
    'Founded in 2004 by Bifa Peng, Wilfer Sails Technology operates Asia\'s largest 45,000 m² sail manufacturing campus in Heyuan, Guangdong.',
}

export default function CompanyProfilePage() {
  return (
    <div className="pt-[var(--header-h)]">
      {/* Hero */}
      <section className="bg-gradient-navy py-24 px-4">
        <div className="mx-auto max-w-4xl text-center">
          <p className="section-label mb-4">About Us</p>
          <h1 className="font-serif text-5xl font-bold text-white md:text-6xl mb-6">
            Company Profile
          </h1>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            The world's leading OEM sailmaker, delivering craftsmanship and precision since 2004.
          </p>
        </div>
      </section>

      {/* Vision */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="section-label mb-3">Our Vision</p>
            <h2 className="font-serif text-4xl font-bold text-navy-900 mb-6">
              China's OEM Sailmaker for the World
            </h2>
            <p className="text-slate-body leading-relaxed mb-4">
              China Wilfer OEM Sails, the leading OEM sailmaker in the world, specialises in crafting
              high-quality sails for global sailmakers. Renowned for our affordable prices and unwavering
              commitment to superior craftsmanship, we exclusively distribute our brand within Mainland
              China, Taiwan and Hong Kong.
            </p>
            <p className="text-slate-body leading-relaxed">
              Ensuring trustworthy quality while meeting the demands of the sailing industry worldwide,
              we combine decades of factory expertise with continuous investment in technology and materials.
            </p>
          </div>
          <div className="bg-sail-cream p-10 space-y-6">
            <div>
              <p className="text-xs font-sans font-semibold uppercase tracking-widest text-accent mb-1">Founded</p>
              <p className="font-serif text-2xl font-bold text-navy-900">2004 — Heyuan, Guangdong</p>
            </div>
            <div>
              <p className="text-xs font-sans font-semibold uppercase tracking-widest text-accent mb-1">Founder</p>
              <p className="font-serif text-2xl font-bold text-navy-900">Bifa Peng</p>
            </div>
            <div>
              <p className="text-xs font-sans font-semibold uppercase tracking-widest text-accent mb-1">Factory</p>
              <p className="font-serif text-2xl font-bold text-navy-900">45,000 m²</p>
            </div>
            <div>
              <p className="text-xs font-sans font-semibold uppercase tracking-widest text-accent mb-1">Position</p>
              <p className="font-serif text-2xl font-bold text-navy-900">Largest in Asia</p>
            </div>
          </div>
        </div>
      </section>

      {/* Business arms */}
      <section className="py-20 bg-sail-cream">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <p className="section-label mb-3">Core Business</p>
          <h2 className="font-serif text-4xl font-bold text-navy-900 mb-12 md:text-5xl">Two Distinct Arms</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 border-t-4 border-accent">
              <h3 className="font-serif text-2xl font-bold text-navy-900 mb-3">Global OEM Manufacturing</h3>
              <p className="text-slate-body leading-relaxed">
                We manufacture sails on behalf of the world's top sailmakers — providing the factory
                capacity, precision engineering, and material expertise that international brands rely on.
                Every sail leaves our factory to the exacting specifications of our OEM partners.
              </p>
            </div>
            <div className="bg-white p-8 border-t-4 border-navy-700">
              <h3 className="font-serif text-2xl font-bold text-navy-900 mb-3">Proprietary Brand (China, HK, TW)</h3>
              <p className="text-slate-body leading-relaxed">
                The Wilfer brand is sold exclusively in Mainland China, Taiwan, and Hong Kong via
                wilferoemsails.com. Sailors in these markets benefit directly from the same quality
                standards we deliver to global OEM customers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quality & Innovation */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <p className="section-label mb-3">Quality</p>
              <h3 className="font-serif text-2xl font-bold text-navy-900 mb-4">Uncompromising Standards</h3>
              <p className="text-slate-body leading-relaxed">
                Sail cloth sourced exclusively from the world's top suppliers — Challenge, Contender,
                and DP — guarantees the raw materials match the skill of our craftspeople.
              </p>
            </div>
            <div>
              <p className="section-label mb-3">Innovation</p>
              <h3 className="font-serif text-2xl font-bold text-navy-900 mb-4">Technology Investment</h3>
              <p className="text-slate-body leading-relaxed">
                From our proprietary 3D Pura Technology to ongoing investment in wind, solar, and sail
                technology innovation, we build the factory of the future today.
              </p>
            </div>
            <div>
              <p className="section-label mb-3">Reach</p>
              <h3 className="font-serif text-2xl font-bold text-navy-900 mb-4">Global Leadership</h3>
              <p className="text-slate-body leading-relaxed">
                Partnerships with sailmakers across Europe, North America, and the Asia-Pacific region
                make Wilfer the most trusted OEM manufacturer in the global sailing industry.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Legal entities */}
      <section className="py-16 bg-navy-900">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <p className="section-label mb-6">Legal Entities</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              'Wilfer Sails Technology (Heyuan) Limited',
              'Williamsport Technology (Heyuan) Co., Ltd',
              'China Wilfer OEM Sails Limited (Hong Kong)',
            ].map((entity) => (
              <div key={entity} className="border border-white/20 p-6">
                <p className="font-serif text-lg font-bold text-white">{entity}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
