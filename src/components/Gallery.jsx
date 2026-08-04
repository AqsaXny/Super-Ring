import { gallery } from '../data/clinicData'
import heroImg from '../assets/hero.png'

export default function Gallery() {
    <section id="gallery" className="bg-surface-low py-16 sm:py-20">
      <div className="mx-auto max-w-container-max px-6">
        <div className="mb-10 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-secondary">Dokumentasi</p>
          <h2 className="mt-3 text-3xl font-semibold text-on-surface sm:text-4xl">Galeri Steril & Homecare</h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.map((item) => (
            <div key={item.label} className="group overflow-hidden rounded-[32px] border border-surface-high bg-white shadow-soft">
              <img src={heroImg} alt={item.alt} className="h-64 w-full object-cover" />
              <div className="p-5">
                <p className="font-semibold text-on-surface">{item.label}</p>
                <p className="mt-2 text-sm text-on-surface-variant">{item.alt}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  
}
