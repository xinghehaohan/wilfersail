import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Security & Privacy',
  description: 'How Wilfer Sails collects, uses, and protects your personal data. Last updated April 2026.',
}

const sections = [
  {
    title: 'Data Collection and Usage',
    body: 'We collect information essential for providing our exceptional sail products and services. This includes data you provide directly (name, email, address, order details) and data collected automatically during website visits (IP address, browser type, pages visited). We use this data to process orders, communicate about your enquiry or order, and improve our services.',
  },
  {
    title: 'Protecting Your Information',
    body: 'We implement industry-standard security measures including SSL/TLS encryption for all data in transit, secure servers with access controls, and regular security audits. We do not store payment card data on our servers — all card transactions are processed by PCI-DSS-compliant third-party processors.',
  },
  {
    title: 'Respecting Your Choices',
    body: 'You may request access to the personal data we hold about you, request correction of inaccurate data, or request deletion of your data where legally permissible. Marketing communications can be unsubscribed from at any time via the link in any email or by contacting Admin@wilfersail.com.',
  },
  {
    title: 'Transparency',
    body: 'We do not sell, rent, or share your personal data with third parties for their marketing purposes. Data may be shared with logistics partners for order fulfilment, with payment processors, and with professional advisers under confidentiality obligations.',
  },
  {
    title: 'Continuous Commitment',
    body: 'At Wilfersails, safeguarding your privacy and ensuring the security of your personal information is our foremost commitment. Our dedication to your trust drives us to maintain the highest standards of data protection and transparency. We review this policy annually and update it when our practices change.',
  },
]

export default function SecurityPrivacyPage() {
  return (
    <div className="pt-[var(--header-h)]">
      <section className="bg-gradient-navy py-24 px-4">
        <div className="mx-auto max-w-4xl text-center">
          <p className="section-label mb-4">Legal</p>
          <h1 className="font-serif text-5xl font-bold text-white md:text-6xl">Security &amp; Privacy</h1>
          <p className="mt-4 text-sm text-white/40">Last updated: April 2026</p>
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
          <p className="text-xs text-slate-body/50">
            For privacy enquiries: <a href="mailto:Admin@wilfersail.com" className="text-accent hover:underline">Admin@wilfersail.com</a>
          </p>
        </div>
      </section>
    </div>
  )
}
