import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Warranty',
  description: 'Wilfer Sails warranty information — coverage, exclusions, and how to make a claim.',
}

export default function WarrantyPage() {
  return (
    <div className="pt-[var(--header-h)]">
      <section className="bg-gradient-navy py-24 px-4">
        <div className="mx-auto max-w-4xl text-center">
          <p className="section-label mb-4">Warranty</p>
          <h1 className="font-serif text-5xl font-bold text-white md:text-6xl">Warranty</h1>
        </div>
      </section>
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-3xl px-4 lg:px-8">
          <div className="bg-sail-cream p-8 text-center">
            <p className="font-serif text-2xl font-bold text-navy-900 mb-4">Warranty Information</p>
            <p className="text-slate-body mb-6">
              {/* TODO: Client to provide full warranty terms — scope, duration, and process */}
              Detailed warranty terms are being finalised. Please contact us directly for warranty
              enquiries on any Wilfer Sails product.
            </p>
            <a href="mailto:Admin@wilfersail.com" className="btn-primary">
              Contact for Warranty Enquiries
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
