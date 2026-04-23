'use client'

import { useEffect, useRef, useState } from 'react'

function useCountUp(target: number, duration = 2000, start = false) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!start) return
    const step = target / (duration / 16)
    let current = 0
    const id = setInterval(() => {
      current = Math.min(current + step, target)
      setValue(Math.floor(current))
      if (current >= target) clearInterval(id)
    }, 16)
    return () => clearInterval(id)
  }, [target, duration, start])

  return value
}

export default function StatCounter({
  value,
  suffix = '',
  label,
}: {
  value: number
  suffix?: string
  label: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const count = useCountUp(value, 2000, visible)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.5 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className="text-center">
      <p className="font-serif text-5xl font-bold text-accent">
        {count}{suffix}
      </p>
      <p className="mt-2 text-sm font-sans font-semibold uppercase tracking-widest text-white/60">{label}</p>
    </div>
  )
}
