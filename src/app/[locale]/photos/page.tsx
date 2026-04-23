import type { Metadata } from 'next'
import Gallery from '@/components/sections/Gallery'
import type { GalleryImage } from '@/components/sections/Gallery'

export const metadata: Metadata = {
  title: 'Photos',
  description: 'Factory and sails gallery — Wilfer Sails Heyuan manufacturing campus and finished sails.',
}

// TODO: Replace with full production image library once client provides hi-res assets.
// Superyacht images are the only real image URLs recovered from the scrape.
const images: GalleryImage[] = [
  { src: 'https://eznowztnl5cs88-pic7.eznetonline.com/upload/142y_uozb.jpg', alt: 'Wilfer Sails superyacht sail', width: 800, height: 600 },
  { src: 'https://eznowztnl5cs88-pic7.eznetonline.com/upload/1_80ok.png', alt: 'Wilfer Sails superyacht', width: 800, height: 600 },
  { src: 'https://eznowztnl5cs88-pic7.eznetonline.com/upload/46affa3f-cddb-4eb3-98a9-00f78dc23951_4cqy.jpg', alt: 'Wilfer Sails red and gold spinnaker', width: 800, height: 600 },
]

export default function PhotosPage() {
  return (
    <div className="pt-[var(--header-h)]">
      <section className="bg-gradient-navy py-24 px-4">
        <div className="mx-auto max-w-4xl text-center">
          <p className="section-label mb-4">Gallery</p>
          <h1 className="font-serif text-5xl font-bold text-white md:text-6xl">Photos</h1>
          <p className="mt-6 text-lg text-white/70 max-w-xl mx-auto">
            A glimpse inside our 45,000 m² factory and the sails we send around the world.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <Gallery images={images} />
          <p className="mt-12 text-center text-sm text-slate-body/50 italic">
            {/* TODO: Populate with full hi-res factory and sail images from client */}
            More photos coming soon. Contact Admin@wilfersail.com for factory visit enquiries.
          </p>
        </div>
      </section>
    </div>
  )
}
