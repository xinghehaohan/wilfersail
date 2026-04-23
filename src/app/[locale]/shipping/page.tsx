import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Shipping',
  description: 'Wilfer Sails shipping information — how we dispatch orders worldwide from our Heyuan factory.',
}

export default function ShippingPage() {
  return (
    <div className="pt-[var(--header-h)]">
      <section className="bg-gradient-navy py-24 px-4">
        <div className="mx-auto max-w-4xl text-center">
          <p className="section-label mb-4">Delivery</p>
          <h1 className="font-serif text-5xl font-bold text-white md:text-6xl">Shipping</h1>
        </div>
      </section>
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-3xl px-4 lg:px-8">
          <div className="bg-sail-cream p-8 text-center">
            <p className="font-serif text-2xl font-bold text-navy-900 mb-4">Shipping Information</p>
            <p className="text-slate-body mb-6">
              {/* TODO: Client to provide full shipping policy — carriers, rates, and lead times by region */}
              Detailed shipping rates and carrier information are being compiled. For urgent shipping
              enquiries, please contact us directly.
            </p>
            <a href="mailto:Admin@wilfersail.com" className="btn-primary">
              Contact for Shipping Enquiries
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
