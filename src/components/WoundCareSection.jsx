import { Bandage, ClipboardList, Droplet, Monitor } from 'lucide-react'
import { woundCare } from '../data/clinicData'

export default function WoundCareSection() {
  return (
    <section
      id="wound-care"
      className="overflow-hidden bg-surface-container-low py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-container-max px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.95fr_0.85fr] lg:items-start lg:gap-10">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary sm:text-sm">
              Perawatan Luka Modern
            </p>
            <h2 className="mt-2.5 text-2xl font-semibold text-on-surface sm:mt-3 sm:text-3xl lg:text-4xl">
              Keseimbangan Kelembapan untuk Penyembuhan Optimal
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-on-surface-variant sm:mt-5 sm:text-base sm:leading-8">
              {woundCare.summary}
            </p>
            <div className="mt-6 grid grid-cols-1 gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-4 lg:grid-cols-1">
              {woundCare.conditions.map((condition) => (
                <div
                  key={condition}
                  className="flex items-center gap-3 rounded-2xl border border-surface-high bg-surface-bright px-4 py-3.5 sm:rounded-3xl sm:px-5 sm:py-4"
                >
                  <Bandage size={20} className="shrink-0 text-primary" />
                  <span className="text-sm font-medium text-on-surface sm:text-base">
                    {condition}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative min-w-0">
            <div className="pointer-events-none absolute inset-0 hidden scale-[1.02] -rotate-2 rounded-[32px] bg-primary-container/5 sm:block" />
            <div className="glass-panel relative z-10 grid grid-cols-1 gap-3.5 rounded-3xl p-5 sm:gap-4 sm:rounded-[32px] sm:p-8">
              <div className="mb-1 sm:mb-2">
                <h3 className="font-headline-sm text-primary">
                  Alur Protokol Perawatan
                </h3>
              </div>

              <div className="flex flex-col gap-2.5 rounded-2xl border border-outline-variant/20 bg-surface-container-lowest p-4 shadow-sm sm:gap-3 sm:p-5">
                <div className="flex items-center justify-between">
                  <span className="font-display-lg text-2xl font-bold text-surface-container-highest sm:text-3xl">
                    01
                  </span>
                  <ClipboardList className="text-primary" size={22} />
                </div>
                <h4 className="font-label-md font-semibold text-on-surface">
                  Pengkajian (Assessment)
                </h4>
                <p className="font-caption text-on-surface-variant">
                  Evaluasi dimensi luka, tingkat eksudat, dan tanda klinis infeksi.
                </p>
              </div>

              <div className="flex flex-col gap-2.5 rounded-2xl border border-outline-variant/20 bg-surface-container-lowest p-4 shadow-sm sm:gap-3 sm:p-5">
                <div className="flex items-center justify-between">
                  <span className="font-display-lg text-2xl font-bold text-surface-container-highest sm:text-3xl">
                    02
                  </span>
                  <Droplet className="text-secondary" size={22} />
                </div>
                <h4 className="font-label-md font-semibold text-on-surface">
                  Pencucian (Cleansing)
                </h4>
                <p className="font-caption text-on-surface-variant">
                  Irigasi gentle menggunakan cairan khusus tanpa merusak jaringan sehat.
                </p>
              </div>

              <div className="flex flex-col gap-2.5 rounded-2xl border border-outline-variant/20 bg-surface-container-lowest p-4 shadow-sm sm:gap-3 sm:p-5">
                <div className="flex items-center justify-between">
                  <span className="font-display-lg text-2xl font-bold text-surface-container-highest sm:text-3xl">
                    03
                  </span>
                  <Bandage className="text-primary" size={22} />
                </div>
                <h4 className="font-label-md font-semibold text-on-surface">
                  Balutan Modern
                </h4>
                <p className="font-caption text-on-surface-variant">
                  Aplikasi primary &amp; secondary dressing (hydrocolloid, foam, alginate).
                </p>
              </div>

              <div className="flex flex-col gap-2.5 rounded-2xl border border-outline-variant/20 bg-surface-container-lowest p-4 shadow-sm sm:gap-3 sm:p-5">
                <div className="flex items-center justify-between">
                  <span className="font-display-lg text-2xl font-bold text-surface-container-highest sm:text-3xl">
                    04
                  </span>
                  <Monitor className="text-secondary" size={22} />
                </div>
                <h4 className="font-label-md font-semibold text-on-surface">
                  Evaluasi Berkala
                </h4>
                <p className="font-caption text-on-surface-variant">
                  Pemantauan progres epitelisasi jaringan hingga luka menutup sempurna.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
