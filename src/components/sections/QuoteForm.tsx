'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { ArrowRight, ArrowLeft, CheckCircle } from 'lucide-react'

type Step = 1 | 2 | 3

const BOAT_TYPES = ['Monohull', 'Multihull / Catamaran', 'Superyacht', 'Racing Keelboat', 'Dinghy', 'Other']
const SAIL_TYPES = ['Mainsail', 'Headsail / Jib', 'Genoa', 'Spinnaker (Asymmetric)', 'Spinnaker (Symmetric)', 'Full Sail Wardrobe', 'Other']
const MATERIALS = ['Dacron (Polyester)', '3D Pura Laminate', 'Carbon Laminate', 'Nylon (Downwind)', 'Not sure — advise me']

export default function QuoteForm() {
  const t = useTranslations('quote')
  const [step, setStep] = useState<Step>(1)
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const [form, setForm] = useState({
    boatType: '',
    boatLength: '',
    boatMake: '',
    sailType: '',
    material: '',
    notes: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
  })

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    setError('')
    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error('Server error')
      setSuccess(true)
    } catch {
      setError(t('error'))
    } finally {
      setSubmitting(false)
    }
  }

  if (success) {
    return (
      <div className="flex flex-col items-center gap-4 py-12 text-center">
        <CheckCircle size={48} className="text-accent" />
        <p className="font-serif text-2xl font-bold text-navy-900">{t('success')}</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Step indicator */}
      <div className="flex items-center gap-2">
        {([1, 2, 3] as Step[]).map((s) => (
          <div key={s} className="flex items-center gap-2">
            <div
              className={`h-8 w-8 flex items-center justify-center text-xs font-bold font-sans ${
                step === s
                  ? 'bg-accent text-white'
                  : step > s
                  ? 'bg-navy-900 text-white'
                  : 'bg-navy-100 text-navy-400'
              }`}
            >
              {s}
            </div>
            {s < 3 && <div className={`h-px w-8 ${step > s ? 'bg-navy-900' : 'bg-navy-100'}`} />}
          </div>
        ))}
        <p className="ml-2 text-sm font-sans text-slate-body">
          {step === 1 ? t('step1') : step === 2 ? t('step2') : t('step3')}
        </p>
      </div>

      {step === 1 && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="block text-xs font-sans font-semibold uppercase tracking-widest text-navy-700 mb-1.5">{t('boatType')}</label>
            <select value={form.boatType} onChange={set('boatType')} required className="w-full border border-navy-200 px-3 py-2.5 text-sm font-sans text-navy-900 bg-white focus:outline-none focus:ring-2 focus:ring-accent">
              <option value="">Select…</option>
              {BOAT_TYPES.map((bt) => <option key={bt}>{bt}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-sans font-semibold uppercase tracking-widest text-navy-700 mb-1.5">{t('boatLength')}</label>
            <input type="number" value={form.boatLength} onChange={set('boatLength')} required placeholder="e.g. 42" className="w-full border border-navy-200 px-3 py-2.5 text-sm font-sans text-navy-900 focus:outline-none focus:ring-2 focus:ring-accent" />
          </div>
          <div>
            <label className="block text-xs font-sans font-semibold uppercase tracking-widest text-navy-700 mb-1.5">{t('boatMake')}</label>
            <input type="text" value={form.boatMake} onChange={set('boatMake')} placeholder="e.g. Beneteau Oceanis 45" className="w-full border border-navy-200 px-3 py-2.5 text-sm font-sans text-navy-900 focus:outline-none focus:ring-2 focus:ring-accent" />
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="block text-xs font-sans font-semibold uppercase tracking-widest text-navy-700 mb-1.5">{t('sailType')}</label>
            <select value={form.sailType} onChange={set('sailType')} required className="w-full border border-navy-200 px-3 py-2.5 text-sm font-sans text-navy-900 bg-white focus:outline-none focus:ring-2 focus:ring-accent">
              <option value="">Select…</option>
              {SAIL_TYPES.map((st) => <option key={st}>{st}</option>)}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-sans font-semibold uppercase tracking-widest text-navy-700 mb-1.5">{t('material')}</label>
            <select value={form.material} onChange={set('material')} className="w-full border border-navy-200 px-3 py-2.5 text-sm font-sans text-navy-900 bg-white focus:outline-none focus:ring-2 focus:ring-accent">
              <option value="">Select…</option>
              {MATERIALS.map((m) => <option key={m}>{m}</option>)}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-sans font-semibold uppercase tracking-widest text-navy-700 mb-1.5">{t('notes')}</label>
            <textarea value={form.notes} onChange={set('notes')} rows={4} placeholder="Tell us about your sailing style, specific requirements, timeline…" className="w-full border border-navy-200 px-3 py-2.5 text-sm font-sans text-navy-900 focus:outline-none focus:ring-2 focus:ring-accent resize-none" />
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-sans font-semibold uppercase tracking-widest text-navy-700 mb-1.5">{t('firstName')}</label>
            <input type="text" value={form.firstName} onChange={set('firstName')} required className="w-full border border-navy-200 px-3 py-2.5 text-sm font-sans text-navy-900 focus:outline-none focus:ring-2 focus:ring-accent" />
          </div>
          <div>
            <label className="block text-xs font-sans font-semibold uppercase tracking-widest text-navy-700 mb-1.5">{t('lastName')}</label>
            <input type="text" value={form.lastName} onChange={set('lastName')} required className="w-full border border-navy-200 px-3 py-2.5 text-sm font-sans text-navy-900 focus:outline-none focus:ring-2 focus:ring-accent" />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-sans font-semibold uppercase tracking-widest text-navy-700 mb-1.5">{t('email')}</label>
            <input type="email" value={form.email} onChange={set('email')} required className="w-full border border-navy-200 px-3 py-2.5 text-sm font-sans text-navy-900 focus:outline-none focus:ring-2 focus:ring-accent" />
          </div>
          <div>
            <label className="block text-xs font-sans font-semibold uppercase tracking-widest text-navy-700 mb-1.5">{t('phone')}</label>
            <input type="tel" value={form.phone} onChange={set('phone')} className="w-full border border-navy-200 px-3 py-2.5 text-sm font-sans text-navy-900 focus:outline-none focus:ring-2 focus:ring-accent" />
          </div>
          <div>
            <label className="block text-xs font-sans font-semibold uppercase tracking-widest text-navy-700 mb-1.5">{t('company')}</label>
            <input type="text" value={form.company} onChange={set('company')} placeholder="Optional — for OEM enquiries" className="w-full border border-navy-200 px-3 py-2.5 text-sm font-sans text-navy-900 focus:outline-none focus:ring-2 focus:ring-accent" />
          </div>
        </div>
      )}

      {error && <p className="text-sm text-red-600">{error}</p>}

      <div className="flex justify-between pt-2">
        {step > 1 ? (
          <button type="button" onClick={() => setStep((s) => (s - 1) as Step)} className="btn-navy flex items-center gap-2 text-xs">
            <ArrowLeft size={14} /> {t('back')}
          </button>
        ) : <span />}

        {step < 3 ? (
          <button type="button" onClick={() => setStep((s) => (s + 1) as Step)} className="btn-primary text-xs">
            {t('next')} <ArrowRight size={14} />
          </button>
        ) : (
          <button type="submit" disabled={submitting} className="btn-primary text-xs disabled:opacity-60">
            {submitting ? t('submitting') : t('submit')} {!submitting && <ArrowRight size={14} />}
          </button>
        )}
      </div>
    </form>
  )
}
