import { BadgeCheck, Home, ShieldCheck, Sparkles } from 'lucide-react'
import { profile } from '../data/clinicData'
import docImg from '../assets/mas_randi1.jpeg'

export default function PractitionerProfile() {
  return (
    <section id="profile" className="overflow-hidden bg-surface-low py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-container-max px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-12">
          {/* Kolom Kiri - Detail Profil */}
          <div className="min-w-0 space-y-5 sm:space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary sm:text-sm">
                Profil Praktisi
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-on-surface sm:text-3xl lg:text-4xl">
                {profile.name}
              </h2>
            </div>

            <p className="max-w-3xl text-sm leading-relaxed text-on-surface-variant sm:text-base">
              {profile.description}
            </p>

            {/* Grid Highlight Keunggulan */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
              {profile.highlights.map((highlight) => (
                <div
                  key={highlight}
                  className="rounded-2xl border border-surface-high bg-surface-bright p-4 shadow-sm transition-all hover:shadow-md sm:rounded-3xl sm:p-5"
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary sm:rounded-2xl">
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
          <div className="min-w-0 rounded-3xl border border-surface-high bg-white p-5 shadow-soft sm:rounded-[32px] sm:p-8">
            <div className="mb-5 aspect-[4/3] w-full overflow-hidden rounded-2xl bg-surface-high sm:mb-6 sm:aspect-square sm:rounded-[28px]">
              <img
                src={docImg}
                alt="Perawat profesional"
                className="h-full w-full object-cover object-center"
              />
            </div>

            <div className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full bg-secondary-container/15 px-3.5 py-2 text-xs font-semibold text-secondary sm:mb-6 sm:text-sm">
              <Home size={17} className="shrink-0" />
              <span>Homecare Kunjungan Rumah</span>
            </div>

            <div className="rounded-2xl bg-primary/5 p-4 sm:rounded-[28px] sm:p-6">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-secondary">
                Keamanan Steril
              </p>
              <h3 className="mt-2 text-lg font-semibold leading-snug text-on-surface sm:text-xl">
                Pembiusan Tanpa Jarum dan Perlindungan Maksimal
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-on-surface-variant sm:mt-3 sm:text-sm">
                Kami menjaga setiap langkah perawatan dengan protokol yang ketat serta dukungan komunikasi yang jelas untuk pasien dan keluarga.
              </p>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 rounded-2xl border border-surface-high bg-surface p-4 sm:mt-6 sm:grid-cols-2 sm:rounded-3xl sm:p-5">
              <div className="flex items-center gap-3 text-primary">
                <Sparkles size={20} className="shrink-0" />
                <p className="text-xs font-semibold text-on-surface sm:text-sm">
                  Garansi Dampingan Sembuh
                </p>
              </div>
              <div className="flex items-center gap-3 text-primary">
                <ShieldCheck size={20} className="shrink-0" />
                <p className="text-xs font-semibold text-on-surface sm:text-sm">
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
