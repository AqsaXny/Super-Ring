import { BadgeCheck, Home, ShieldCheck, Sparkles } from 'lucide-react'
import { profile } from '../data/clinicData'
import heroImg from '../assets/hero.png'
import docImg from '../assets/dummyImage.jpg'

export default function PractitionerProfile() {
  return (
    <section id="profile" className="bg-blue-50 py-10 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-start lg:gap-12">
          
          {/* Kolom Kiri - Detail Profil */}
          <div className="space-y-6">
            <div>
              <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-secondary">
                Profil Praktisi
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-on-surface sm:text-3xl md:text-4xl">
                {profile.name}
              </h2>
            </div>

            <p className="max-w-3xl text-sm sm:text-base leading-relaxed text-on-surface-variant">
              {profile.description}
            </p>

            {/* Grid Highlight Keunggulan */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
              {profile.highlights.map((highlight) => (
                <div
                  key={highlight}
                  className="rounded-2xl sm:rounded-3xl border border-surface-high bg-surface-bright p-4 sm:p-5 shadow-sm transition-all hover:shadow-md"
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl sm:rounded-2xl bg-primary/10 text-primary">
                      <BadgeCheck size={20} />
                    </span>
                    <p className="text-sm font-semibold text-on-surface sm:text-base">
                      {highlight}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Kolom Kanan - Kartu Foto & Info Tambahan */}
          <div className="rounded-3xl sm:rounded-[32px] border border-surface-high bg-white p-5 sm:p-8 shadow-soft">
            
            {/* Foto Praktisi (Responsif dengan Aspect Ratio) */}
            <div className="mb-6 aspect-[4/3] w-full overflow-hidden rounded-2xl sm:rounded-[28px] bg-surface-high sm:aspect-square">
              <img
                src={docImg}
                alt="Dokter profesional"
                className="h-full w-full object-cover object-center"
              />
            </div>

            {/* Tag / Badge Homecare */}
            <div className="mb-6 inline-flex max-w-full items-center gap-2.5 rounded-full bg-secondary-container/10 px-3.5 py-2 text-xs sm:text-sm font-semibold text-secondary">
              <Home size={18} className="shrink-0" />
              <span className="truncate">Homecare Kunjungan Rumah</span>
            </div>

            {/* Info Keamanan Steril */}
            <div className="rounded-2xl sm:rounded-[28px] bg-primary/5 p-4 sm:p-6">
              <p className="text-xs uppercase tracking-[0.2em] text-secondary font-medium">
                Keamanan Steril
              </p>
              <h3 className="mt-2 text-lg sm:text-xl font-semibold text-on-surface leading-snug">
                Pembiusan Tanpa Jarum dan Perlindungan Maksimal
              </h3>
              <p className="mt-2 sm:mt-4 text-xs sm:text-sm leading-relaxed text-on-surface-variant">
                Kami menjaga setiap langkah perawatan dengan protokol yang ketat serta dukungan komunikasi yang jelas untuk pasien dan keluarga.
              </p>
            </div>

            {/* Garansi & Protokol (Grid Responsif di HP) */}
            <div className="mt-6 sm:mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 rounded-2xl sm:rounded-3xl border border-surface-high bg-surface p-4 sm:p-5">
              <div className="flex items-center gap-3 text-primary">
                <Sparkles size={20} className="shrink-0" />
                <p className="text-xs sm:text-sm font-semibold text-on-surface">
                  Garansi Dampingan Sembuh
                </p>
              </div>
              <div className="flex items-center gap-3 text-primary">
                <ShieldCheck size={20} className="shrink-0" />
                <p className="text-xs sm:text-sm font-semibold text-on-surface">
                  Protokol Perawatan Ketat
                </p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  )
}