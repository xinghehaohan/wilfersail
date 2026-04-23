'use client'

import Image from 'next/image'
import { useState } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

export interface GalleryImage {
  src: string
  alt: string
  width?: number
  height?: number
}

export default function Gallery({ images }: { images: GalleryImage[] }) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const prev = () => setLightboxIndex((i) => (i === null || i === 0 ? images.length - 1 : i - 1))
  const next = () => setLightboxIndex((i) => (i === null ? 0 : (i + 1) % images.length))

  return (
    <>
      <div className="columns-2 md:columns-3 lg:columns-4 gap-3 space-y-3">
        {images.map((img, i) => (
          <button
            key={img.src}
            onClick={() => setLightboxIndex(i)}
            className="block w-full overflow-hidden group"
          >
            <Image
              src={img.src}
              alt={img.alt}
              width={img.width ?? 600}
              height={img.height ?? 400}
              className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
          </button>
        ))}
      </div>

      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-[300] flex items-center justify-center bg-black/95"
          onClick={() => setLightboxIndex(null)}
        >
          <button onClick={(e) => { e.stopPropagation(); prev() }} className="absolute left-4 text-white hover:text-accent transition-colors">
            <ChevronLeft size={40} />
          </button>
          <button onClick={(e) => { e.stopPropagation(); next() }} className="absolute right-4 text-white hover:text-accent transition-colors">
            <ChevronRight size={40} />
          </button>
          <button onClick={() => setLightboxIndex(null)} className="absolute top-4 right-4 text-white hover:text-accent transition-colors">
            <X size={28} />
          </button>
          <div className="max-h-[90vh] max-w-[90vw]" onClick={(e) => e.stopPropagation()}>
            <Image
              src={images[lightboxIndex].src}
              alt={images[lightboxIndex].alt}
              width={1200}
              height={800}
              className="max-h-[90vh] w-auto object-contain"
            />
          </div>
        </div>
      )}
    </>
  )
}
