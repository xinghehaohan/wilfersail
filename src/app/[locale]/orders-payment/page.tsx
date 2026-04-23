import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Orders & Payment',
  description: 'Wilfer Sails orders and payment FAQ — lead times, payment methods, cancellations, returns, and supported currencies.',
}

const faqs = [
  {
    q: 'Are all Wilfer Sails products always in stock?',
    a: 'Wilfer Sails strives to maintain updated stock levels on our website. If a product is running low, you\'ll receive a notification via email. Please note that items in your basket are not reserved, so stock availability may change before you finalise your purchase.',
  },
  {
    q: 'What is the lead time for my order?',
    a: 'Standard lead time is 2–3 weeks. If you need your sail urgently, a 1-week expedited option is available — please contact us before placing your order to confirm availability.',
  },
  {
    q: 'Can I check out as a guest?',
    a: 'Yes. Guest checkout is available. Creating an account is optional but gives you order tracking, reorder convenience, and access to your order history.',
  },
  {
    q: 'Can I change my order after placing it?',
    a: 'Order changes can be accommodated within 24 hours of placing the order. Contact Admin@wilfersail.com immediately if you need to make changes.',
  },
  {
    q: 'Can I cancel my order?',
    a: 'Cancellations are accepted within 24 hours of order placement if production has not yet started. Once cutting has begun, cancellation is not possible as the sail is built to your specification.',
  },
  {
    q: 'What is your return policy?',
    a: 'Custom-built sails are non-returnable unless there is a manufacturing defect. If you believe there is a defect, contact us within 14 days of delivery with photos and we will assess the claim.',
  },
  {
    q: 'Are VAT and import tariffs included in the price?',
    a: 'No. Prices are quoted ex-factory Heyuan. VAT, import duties, and tariffs applicable in your country are the buyer\'s responsibility. We recommend consulting a freight forwarder familiar with your local regulations.',
  },
  {
    q: 'What payment methods do you accept?',
    a: 'We accept PayPal, major credit cards (Visa, Mastercard, Amex), WeChat Pay, and Alipay.',
  },
  {
    q: 'What is a CVC/CVV number?',
    a: 'The CVC (Card Verification Code) or CVV (Card Verification Value) is a 3-digit number on the back of Visa/Mastercard, or a 4-digit number on the front of American Express cards. It is required for all card-not-present transactions.',
  },
  {
    q: 'What currencies do you support?',
    a: 'We accept EUR (€), GBP (£), USD ($), and CNY (¥). Your card will be charged in your chosen currency.',
  },
  {
    q: 'How long does a refund take?',
    a: 'Approved refunds are processed within 14 working days. The time for funds to appear in your account depends on your bank or payment provider.',
  },
]

export default function OrdersPaymentPage() {
  return (
    <div className="pt-[var(--header-h)]">
      <section className="bg-gradient-navy py-24 px-4">
        <div className="mx-auto max-w-4xl text-center">
          <p className="section-label mb-4">Help</p>
          <h1 className="font-serif text-5xl font-bold text-white md:text-6xl">Orders &amp; Payment</h1>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-3xl px-4 lg:px-8">
          <div className="space-y-8">
            {faqs.map((faq, i) => (
              <div key={i} className="border-b border-navy-100 pb-8">
                <h3 className="font-serif text-lg font-bold text-navy-900 mb-3">{faq.q}</h3>
                <p className="text-slate-body text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
