import { useState } from 'react'
import { certificates } from '../data/clinicData'

export default function Certificates() {
  const [active, setActive] = useState(null)

  return (
    <section id="certificates" className="overflow-hidden py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-container-max px-4 sm:px-6">
        <div className="mb-8 text-center sm:mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary sm:text-sm">
            Sertifikat
          </p>
          <h2 className="mt-2.5 text-2xl font-semibold text-on-surface sm:mt-3 sm:text-3xl lg:text-4xl">
            Kredensial Medis Kami
          </h2>
        </div>

        {/* Grid Card Sertifikat */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {certificates.map((certificate, index) => (
            <button
              key={`${certificate.title}-${index}`}
              type="button"
              className="group flex w-full flex-col overflow-hidden rounded-3xl border border-surface-high bg-surface-bright p-5 text-left shadow-soft transition hover:border-primary hover:shadow-md sm:rounded-[32px] sm:p-6"
              onClick={() => setActive(index)}
            >
              <div className="mb-4 aspect-[4/3] w-full overflow-hidden rounded-2xl bg-surface-low sm:mb-5">
                <img
                  src={certificate.image}
                  alt={certificate.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  onError={(e) => {
                    e.currentTarget.src =
                      'https://placehold.co/600x450/e2e8f0/475569?text=Sertifikat+Medis'
                  }}
                />
              </div>

              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
                Sertifikat
              </p>
              <h3 className="mt-2 text-lg font-semibold text-on-surface sm:text-xl">
                {certificate.title}
              </h3>
              <p className="mt-1 text-sm text-on-surface-variant">
                {certificate.subtitle}
              </p>
            </button>
          ))}
        </div>

        {/* Modal Detail Sertifikat saat diklik */}
        {active !== null && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 backdrop-blur-sm sm:p-4"
            onClick={() => setActive(null)}
          >
            <div
              className="max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-surface-bright p-5 shadow-2xl sm:rounded-[32px] sm:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <h3 className="text-lg font-semibold text-on-surface sm:text-2xl">
                    {certificates[active].title}
                  </h3>
                  <p className="mt-1 text-sm text-on-surface-variant">
                    {certificates[active].subtitle}
                  </p>
                </div>
                <button
                  type="button"
                  className="inline-flex shrink-0 items-center gap-2 rounded-full border border-outline/40 bg-surface px-4 py-2 text-sm font-semibold text-on-surface transition hover:bg-surface-low"
                  onClick={() => setActive(null)}
                >
                  Tutup
                </button>
              </div>

              <div className="mt-5 overflow-hidden rounded-2xl border border-surface-high bg-surface-low sm:mt-6 sm:rounded-[24px]">
                <img
                  src={certificates[active].image}
                  alt={certificates[active].title}
                  className="mx-auto h-auto max-h-[55vh] w-full object-contain"
                  onError={(e) => {
                    e.currentTarget.src =
                      'https://placehold.co/800x600/e2e8f0/475569?text=Sertifikat+Medis'
                  }}
                />
              </div>

              <p className="mt-5 text-center text-xs text-on-surface-variant sm:mt-6">
                * Dokumen asli dan kredensial terverifikasi dapat ditunjukkan pada saat konsultasi/tindakan langsung.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
