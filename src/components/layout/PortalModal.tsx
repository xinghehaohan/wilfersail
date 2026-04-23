'use client'

import { useTranslations } from 'next-intl'
import { X } from 'lucide-react'

export default function PortalModal({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  const t = useTranslations('portal')
  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-navy-900/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md bg-sail-white p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-slate-body hover:text-navy-900"
          aria-label="Close"
        >
          <X size={20} />
        </button>
        <h2 className="font-serif text-2xl font-bold text-navy-900 mb-3">{t('title')}</h2>
        <p className="text-slate-body mb-6">{t('body')}</p>
        <a
          href="mailto:Admin@wilfersail.com"
          className="btn-primary"
        >
          {t('cta')}
        </a>
        {/* TODO: /portal/login route for future B2B auth integration */}
      </div>
    </div>
  )
}
