import { Star } from 'lucide-react'
import { testimonials } from '../data/clinicData'

export default function Testimonials() {
  return (
    <section id="testimonials" className="overflow-hidden bg-surface-low py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-container-max px-4 sm:px-6">
        <div className="mb-8 text-center sm:mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary sm:text-sm">
            Testimoni
          </p>
          <h2 className="mt-2.5 text-2xl font-bold text-primary sm:mt-3 sm:text-3xl lg:text-4xl">
            Pengalaman &amp; Kepercayaan
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-on-surface-variant sm:mt-4 sm:text-base">
            Kami berdedikasi memberikan pelayanan medis profesional dengan sentuhan hangat. Ribuan pasien telah mempercayakan perawatan mereka kepada kami.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item) => (
            <article
              key={item.name}
              className="flex flex-col justify-between rounded-3xl border border-surface-high bg-surface-bright p-6 shadow-soft sm:rounded-[32px] sm:p-8"
            >
              <div>
                <div className="mb-4 flex gap-1 text-accent sm:mb-5">
                  {[...Array(5)].map((_, index) => (
                    <Star key={index} size={18} className="fill-accent" />
                  ))}
                </div>

                {/* Foto di bawah bintang */}
                {item.photo && (
                  <div className="mb-4 overflow-hidden rounded-2xl sm:mb-5">
                    <img
                      src={item.photo}
                      alt={`Foto ${item.name}`}
                      className="h-48 w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                )}

                <p className="text-sm leading-relaxed text-on-surface-variant sm:text-base sm:leading-8">
                  “{item.quote}”
                </p>
              </div>
              <div className="mt-6 rounded-2xl bg-surface-low px-4 py-3.5 sm:mt-8 sm:rounded-3xl sm:py-4">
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