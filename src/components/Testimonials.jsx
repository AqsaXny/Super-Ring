import { Star } from 'lucide-react'
import { testimonials } from '../data/clinicData'

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16 sm:py-20 bg-blue-50">
      <div className="mx-auto max-w-container-max px-6">
        <div className="mb-10 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-secondary">Testimoni</p>
          <h2 className="mt-3 text-3xl font-bold text-primary sm:text-4xl">Pengalaman & Kepercayaan</h2>
          <p className="mt-4 text-body-md text-on-surface-variant max-w-2xl mx-auto">Kami berdedikasi memberikan pelayanan medis profesional dengan sentuhan hangat. Ribuan pasien telah mempercayakan perawatan mereka kepada kami.</p>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {testimonials.map((item) => (
            <article key={item.name} className="rounded-[32px] border border-surface-high bg-surface-bright p-8 shadow-soft">
              <div className="mb-5 flex gap-1 text-accent">
                {[...Array(5)].map((_, index) => (
                  <Star key={index} size={18} />
                ))}
              </div>
              <p className="text-base leading-8 text-on-surface-variant">“{item.quote}”</p>
              <div className="mt-8 rounded-3xl bg-surface-low px-4 py-4">
                <p className="font-semibold text-on-surface">{item.name}</p>
                <p className="text-sm text-on-surface-variant">{item.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
