import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: 'Wilfer Sails Terms and Conditions — website usage, intellectual property, orders, warranty, liability, privacy, and governing law.',
}

const sections = [
  {
    title: 'Introduction',
    body: 'These Terms & Conditions apply to the use of the Wilfer Sails website. By accessing or using our site, you agree to these terms.',
  },
  {
    title: 'Website Usage',
    body: 'Use of this website is subject to compliance with applicable laws and acceptance of these terms without infringing on others\' rights.',
  },
  {
    title: 'Intellectual Property',
    body: 'All content, trademarks, and intellectual property on this website are owned by Wilfer Sails or used under licence. Reproduction, distribution, or modification without written permission is prohibited.',
  },
  {
    title: 'Orders & Purchases',
    body: 'Orders placed on this site constitute a binding purchase agreement subject to our order confirmation. We reserve the right to refuse or cancel orders at our discretion. All custom orders are non-refundable once production has commenced.',
  },
  {
    title: 'Product Information & Warranty',
    body: 'Product descriptions are provided in good faith. Actual products may vary slightly from descriptions or images. Our warranty terms are outlined on the Warranty page. We do not warrant that sails will achieve specific performance targets as performance is affected by factors beyond our control.',
  },
  {
    title: 'Limitation of Liability',
    body: 'To the maximum extent permitted by law, Wilfer Sails shall not be liable for indirect, consequential, or incidental damages arising from use of our products or website.',
  },
  {
    title: 'Privacy',
    body: 'We collect and process personal data as described in our Security & Privacy policy. By using this website, you consent to such processing.',
  },
  {
    title: 'Governing Law',
    body: 'These terms are governed by the laws of the People\'s Republic of China. Disputes shall be subject to the exclusive jurisdiction of the courts of Guangdong Province.',
  },
  {
    title: 'Changes to Terms',
    body: 'We may update these terms at any time. Continued use of the website following changes constitutes acceptance of the revised terms.',
  },
  {
    title: 'Contact',
    body: 'For queries about these terms, contact Admin@wilfersail.com.',
  },
]

export default function TermsPage() {
  return (
    <div className="pt-[var(--header-h)]">
      <section className="bg-gradient-navy py-24 px-4">
        <div className="mx-auto max-w-4xl text-center">
          <p className="section-label mb-4">Legal</p>
          <h1 className="font-serif text-5xl font-bold text-white md:text-6xl">Terms &amp; Conditions</h1>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-3xl px-4 lg:px-8 space-y-8">
          {sections.map((s) => (
            <div key={s.title} className="border-b border-navy-100 pb-8">
              <h2 className="font-serif text-xl font-bold text-navy-900 mb-3">{s.title}</h2>
              <p className="text-slate-body text-sm leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
