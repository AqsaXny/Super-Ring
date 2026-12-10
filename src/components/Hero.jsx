import { ArrowRight, ShieldCheck, Star } from 'lucide-react'
import { hero } from '../data/clinicData'
import docImg from '../assets/mas_randi2.jpeg'

export default function Hero({ onOpenConsult }) {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-surface-low py-10 sm:py-16 lg:py-20"
    >
      {/* Background Decor Glow */}
      <div className="pointer-events-none absolute -left-20 top-0 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-secondary/10 blur-3xl" />

      <div className="mx-auto flex max-w-container-max flex-col gap-10 px-4 sm:px-6 xl:flex-row xl:items-center xl:gap-16">
        {/* Kolom Kiri: Teks & Informasi */}
        <div className="min-w-0 flex-1 space-y-5 sm:space-y-6">
          {/* Status Availability Badge */}
          <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3.5 py-2 text-xs font-semibold text-primary shadow-sm backdrop-blur-sm sm:px-4 sm:text-sm">
            <Star size={15} className="shrink-0 fill-primary" />
            <span>Jadwal Tersedia Hari Ini</span>
          </div>

          {/* Title & Subtitle */}
          <div className="space-y-3 sm:space-y-4">
            <h1 className="font-display-lg text-2xl font-bold leading-[1.2] tracking-tight text-on-surface sm:text-4xl lg:text-5xl xl:text-[52px]">
              {hero.title}
            </h1>
            <p className="font-body-lg max-w-2xl text-sm leading-relaxed text-on-surface-variant sm:text-base lg:text-lg">
              {hero.subtitle}
            </p>
          </div>

          {/* Badges Keunggulan */}
          <div className="flex flex-wrap gap-2.5 pt-1 sm:gap-3">
            {hero.badges.map((badge) => (
              <div
                key={badge}
                className="flex items-center gap-2 rounded-2xl border border-surface-high bg-surface-bright/90 px-3.5 py-2 text-xs font-medium text-on-surface shadow-xs backdrop-blur-sm sm:px-4 sm:py-2.5 sm:text-sm"
              >
                <ShieldCheck size={17} className="shrink-0 text-primary" />
                <span>{badge}</span>
              </div>
            ))}
          </div>

          {/* Tombol CTA */}
          <div className="flex flex-col items-stretch gap-3 pt-2 sm:flex-row sm:items-center sm:gap-4">
            <button
              type="button"
              onClick={onOpenConsult}
              className="inline-flex min-h-[50px] w-full items-center justify-center gap-3 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-on-primary shadow-lg shadow-primary/20 transition-all hover:scale-[1.02] hover:bg-primary-container hover:shadow-xl active:scale-[0.98] sm:w-auto sm:px-8 sm:py-4 sm:text-base"
            >
              <span>Konsultasi / Hubungi WhatsApp</span>
              <ArrowRight size={19} className="shrink-0" />
            </button>
          </div>
        </div>

        {/* Kolom Kanan: Foto Full dengan Floating Badges */}
        <div className="mx-auto w-full max-w-md flex-1 sm:max-w-xl xl:max-w-none">
          <div className="relative overflow-hidden rounded-3xl border border-surface-high/60 bg-surface-bright shadow-2xl transition-all duration-300 sm:rounded-[36px]">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-surface-low sm:aspect-[3/4] xl:aspect-[4/5]">
              <img
                src={docImg}
                alt="Perawat profesional"
                className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                onError={(e) => {
                  e.currentTarget.src =
                    'https://placehold.co/600x800/00685f/ffffff?text=Praktisi+Medis'
                }}
              />

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />

              <div className="absolute left-3 top-3 max-w-[calc(100%-1.5rem)] rounded-2xl border border-white/20 bg-white/90 px-3 py-2 text-[11px] font-semibold text-primary shadow-md backdrop-blur-md sm:left-6 sm:top-6 sm:px-4 sm:py-2.5 sm:text-sm">
                Perawat Homecare Tersertifikasi
              </div>

              <div className="absolute bottom-3 right-3 max-w-[calc(100%-1.5rem)] rounded-2xl border border-white/20 bg-primary/95 px-3 py-2 text-[11px] font-semibold text-white shadow-lg backdrop-blur-md sm:bottom-6 sm:right-6 sm:px-4 sm:py-2.5 sm:text-sm">
                Siap Kunjungan Rumah
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
