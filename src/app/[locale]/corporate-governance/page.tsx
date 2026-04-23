import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Corporate Governance',
  description: 'Wilfer Sails corporate governance — transparency, accountability, and integrity across all three legal entities.',
}

export default function CorporateGovernancePage() {
  return (
    <div className="pt-[var(--header-h)]">
      <section className="bg-gradient-navy py-24 px-4">
        <div className="mx-auto max-w-4xl text-center">
          <p className="section-label mb-4">Company</p>
          <h1 className="font-serif text-5xl font-bold text-white md:text-6xl">Corporate Governance</h1>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-4xl px-4 lg:px-8 space-y-12">
          <div>
            <h2 className="font-serif text-3xl font-bold text-navy-900 mb-4">Our Governance Framework</h2>
            <p className="text-slate-body leading-relaxed">
              Wilfer Sails operates across three legal entities with clear lines of accountability to our
              customers, partners, and employees. Our governance framework ensures that every decision —
              from supplier selection to production standards — is made with transparency and long-term
              value in mind.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { title: 'Transparency', body: 'Open communication with OEM partners on lead times, material sourcing, and production status.' },
              { title: 'Accountability', body: 'Clear quality-control checkpoints at every production stage, with documented sign-off processes.' },
              { title: 'Integrity', body: 'Honest pricing, reliable delivery commitments, and no hidden fees in any OEM relationship.' },
              { title: 'Continuous Improvement', body: 'Annual operational reviews feed directly into factory process upgrades and sustainability targets.' },
            ].map((item) => (
              <div key={item.title} className="border-l-4 border-accent pl-6">
                <h3 className="font-serif text-xl font-bold text-navy-900 mb-2">{item.title}</h3>
                <p className="text-slate-body text-sm leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-slate-body/60 italic">
            {/* TODO: Add client-provided board/leadership details here */}
            Full governance documentation available to OEM partners on request — contact Admin@wilfersail.com.
          </p>
        </div>
      </section>
    </div>
  )
}
