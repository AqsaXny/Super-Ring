import { ArrowRight, CheckCircle2, HeartPulse, Shield, Sparkles } from 'lucide-react'
import { services } from '../data/clinicData'

const serviceIcons = [CheckCircle2, HeartPulse]

export default function DualServices({ onOpenConsult }) {
  return (
    <section id="services" className="overflow-hidden py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-container-max px-4 sm:px-6">
        <div className="mb-8 text-center sm:mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary sm:text-sm">
            Layanan Unggulan Kami
          </p>
          <h2 className="mt-2.5 text-2xl font-bold text-on-surface sm:mt-3 sm:text-3xl lg:text-4xl">
            Kami menyediakan dua layanan utama
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {services.map((item, index) => {
            const Icon = serviceIcons[index] || Sparkles
            const isSunat = item.title === 'Sunat Modern'
            return (
              <article
                key={item.title}
                className="flex h-full flex-col rounded-3xl border border-outline-variant/30 bg-surface-container-lowest p-5 shadow-sm transition-shadow duration-300 hover:shadow-md sm:p-8"
              >
                <div className="mb-5 flex items-start gap-4 sm:mb-6">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-surface-container text-primary shadow-sm sm:h-16 sm:w-16">
                    <Icon size={26} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-xl font-semibold text-primary sm:text-2xl">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-on-surface-variant">
                      {isSunat
                        ? 'Metode sunat terkini yang dirancang untuk meminimalisir trauma dan mempercepat penyembuhan.'
                        : 'Pendekatan komprehensif perawatan luka modern untuk kelembapan optimal dan penyembuhan lebih cepat.'}
                    </p>
                  </div>
                </div>

                <div className="mb-5 flex flex-wrap gap-2 sm:mb-6 sm:gap-3">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-primary-container/10 px-3 py-1.5 text-xs font-semibold text-primary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mb-6 space-y-2.5 sm:mb-8 sm:space-y-3">
                  {item.highlights.map((highlight) => (
                    <div
                      key={highlight}
                      className="flex items-center gap-3 rounded-2xl border border-surface-high bg-white px-4 py-3 text-sm text-on-surface shadow-sm"
                    >
                      <Shield size={18} className="shrink-0 text-primary" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>

                {isSunat ? (
                  <div className="mt-auto flex flex-col gap-3 sm:flex-row">
                    <a
                      href="#methods"
                      className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full border border-secondary px-5 py-3 text-center text-sm font-semibold text-secondary transition-colors hover:bg-secondary hover:text-white"
                    >
                      <span>Pelajari Metode</span>
                      <ArrowRight size={16} className="shrink-0" />
                    </a>
                    <button
                      type="button"
                      onClick={() => onOpenConsult('sunat-form')}
                      className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-primary-container"
                    >
                      <span>Daftar via WhatsApp</span>
                      <ArrowRight size={16} className="shrink-0" />
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => onOpenConsult('choose')}
                    className="mt-auto inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-secondary px-6 py-3 text-center text-sm font-semibold text-secondary transition-colors hover:bg-secondary hover:text-white"
                  >
                    <span>Konsultasi Luka via WhatsApp</span>
                    <ArrowRight size={16} className="shrink-0" />
                  </button>
                )}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
