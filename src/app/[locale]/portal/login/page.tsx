// TODO: Future B2B OEM partner portal — authentication integration point.
// This route is intentionally left as a placeholder. Replace with real auth flow
// (e.g. NextAuth with credentials provider or SSO) when client is ready.

import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Partner Portal Login',
  description: 'OEM partner login — coming soon.',
}

export default function PortalLoginPage() {
  return (
    <div className="pt-[var(--header-h)] min-h-screen flex items-center justify-center bg-navy-900">
      <div className="text-center max-w-md px-8">
        <p className="section-label mb-4">Partner Portal</p>
        <h1 className="font-serif text-4xl font-bold text-white mb-4">Login Coming Soon</h1>
        <p className="text-white/60 mb-8">
          The B2B partner portal is under development. For account access, please contact us directly.
        </p>
        <a href="mailto:Admin@wilfersail.com" className="btn-primary">
          Contact Admin@wilfersail.com
        </a>
      </div>
    </div>
  )
}
