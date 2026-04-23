import type { Metadata } from 'next'
import { Phone, Mail, MapPin } from 'lucide-react'
import QuoteForm from '@/components/sections/QuoteForm'

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with Wilfer Sails — request a custom sail quote, enquire about OEM partnerships, or visit our factory in Heyuan, China.',
}

export default function ContactPage() {
  return (
    <div className="pt-[var(--header-h)]">
      <section className="bg-gradient-navy py-24 px-4">
        <div className="mx-auto max-w-4xl text-center">
          <p className="section-label mb-4">Get in Touch</p>
          <h1 className="font-serif text-5xl font-bold text-white md:text-6xl">Contact Us</h1>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact details */}
          <div className="space-y-10">
            <div>
              <p className="section-label mb-4">Our Details</p>
              <h2 className="font-serif text-3xl font-bold text-navy-900 mb-8">Talk to Our Team</h2>
              <div className="space-y-5 text-slate-body">
                <div className="flex items-start gap-4">
                  <Phone size={18} className="shrink-0 text-accent mt-0.5" />
                  <div>
                    <p className="text-xs font-sans font-semibold uppercase tracking-widest text-navy-400 mb-1">Phone</p>
                    <a href="tel:+8613310801825" className="hover:text-navy-900 transition-colors">+86 133 1080 1825</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Mail size={18} className="shrink-0 text-accent mt-0.5" />
                  <div>
                    <p className="text-xs font-sans font-semibold uppercase tracking-widest text-navy-400 mb-1">Email (General)</p>
                    <a href="mailto:Admin@wilfersail.com" className="hover:text-navy-900 transition-colors">Admin@wilfersail.com</a>
                    <br />
                    <a href="mailto:wilfersail@gmail.com" className="hover:text-navy-900 transition-colors">wilfersail@gmail.com</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <MapPin size={18} className="shrink-0 text-accent mt-0.5" />
                  <div>
                    <p className="text-xs font-sans font-semibold uppercase tracking-widest text-navy-400 mb-1">Factory Address</p>
                    <p>
                      Wilfer Sail Technology (Heyuan) Co., Ltd<br />
                      2 Jinlong Road, Zicheng Industrial Park<br />
                      Zijin County, Heyuan City<br />
                      Guangdong, China, 516023
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map placeholder */}
            <div className="h-64 bg-sail-cream flex items-center justify-center">
              {/* TODO: Embed Google Maps iframe for Heyuan factory location */}
              <p className="text-slate-body/50 text-sm text-center px-4">
                Interactive map coming soon.<br />
                2 Jinlong Road, Zijin County, Heyuan City, Guangdong
              </p>
            </div>
          </div>

          {/* Quote form */}
          <div>
            <p className="section-label mb-4">Request a Quote</p>
            <h2 className="font-serif text-3xl font-bold text-navy-900 mb-8">Tell Us About Your Sails</h2>
            <QuoteForm />
          </div>
        </div>
      </section>
    </div>
  )
}
