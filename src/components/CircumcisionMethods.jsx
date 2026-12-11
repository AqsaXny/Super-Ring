import { useState } from 'react'
import { ArrowRight, BadgeCheck, Check, Gift, ShieldCheck, Sparkles, Star } from 'lucide-react'
import { methods, rcCarFallbackImage, sunatMethodPackages } from '../data/clinicData'

const BONUS_METHODS = ['Ring / Klamp', 'Sealer / Lem']

export default function CircumcisionMethods({ onSelectPackage }) {
  const [selectedBonusMethod, setSelectedBonusMethod] = useState('Ring / Klamp')
  const activeBonuses = sunatMethodPackages[selectedBonusMethod]?.bonuses || []

  const handleChoose = (metodeSunat, bonusId = 'tanpa-hadiah') => {
    if (onSelectPackage) {
      onSelectPackage(metodeSunat, bonusId)
    }
  }

  return (
    <section id="methods" className="overflow-hidden py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-container-max px-4 sm:px-6">
        <div className="mb-8 text-center sm:mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary sm:text-sm">
            Metode &amp; Paket Harga Sunat
          </p>
          <h2 className="mt-2.5 text-2xl font-semibold text-on-surface sm:mt-3 sm:text-3xl lg:text-4xl">
            Metode yang Kami Sediakan
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-on-surface-variant sm:text-base">
            Semua paket sudah termasuk <strong>Celana Dalam Sunat dan Obat</strong>. Khusus metode{' '}
            <strong className="text-primary">Ring / Klamp</strong> &amp;{' '}
            <strong className="text-primary">Sealer / Lem</strong>, dapatkan pilihan hadiah{' '}
            <strong className="text-accent">Mobil Remot</strong> agar si kecil semakin semangat!
          </p>
        </div>

        {/* 3 Metode Utama */}
        <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {methods.map((method) => (
            <article
              key={method.title}
              className={`relative flex flex-col rounded-3xl border p-5 shadow-soft transition hover:shadow-md sm:rounded-[32px] sm:p-8 ${
                method.featured
                  ? 'border-primary/40 bg-gradient-to-b from-primary/[0.04] to-surface-bright ring-1 ring-primary/15'
                  : 'border-surface-high bg-surface-bright'
              }`}
            >
              {method.featured && (
                <div className="mb-3 inline-flex w-fit items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-xs">
                  <Gift size={13} />
                  <span>Bisa Bonus Mobil Remot</span>
                </div>
              )}

              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex w-fit items-center gap-2 rounded-full bg-secondary-container/15 px-3.5 py-1.5 text-xs font-semibold text-secondary sm:text-sm">
                  <BadgeCheck size={16} className="shrink-0" />
                  <span>{method.age}</span>
                </div>
                <span className="rounded-full bg-primary/10 px-3.5 py-1.5 text-xs font-bold text-primary sm:text-sm">
                  {method.priceLabel}
                </span>
              </div>

              <h3 className="text-xl font-semibold text-on-surface sm:text-2xl">
                {method.title}
              </h3>
              <p className="mt-1.5 text-sm text-on-surface-variant">{method.subtitle}</p>

              <p className="mt-3 rounded-xl bg-surface-low px-3.5 py-2 text-xs font-medium text-on-surface">
                {method.includeNote}
              </p>

              <div className="mt-5 space-y-2.5 sm:mt-6 sm:space-y-3">
                {method.benefits.map((benefit) => (
                  <div
                    key={benefit}
                    className="flex items-center gap-3 rounded-2xl border border-surface-high bg-surface-low px-4 py-3 text-sm text-on-surface"
                  >
                    <Sparkles size={17} className="shrink-0 text-accent" />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() =>
                  handleChoose(
                    method.id,
                    method.featured ? 'mobil-remot-sedang' : 'tanpa-hadiah'
                  )
                }
                className={`mt-6 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition ${
                  method.featured
                    ? 'bg-primary text-white shadow-soft hover:bg-primary-container'
                    : 'border border-primary/30 bg-white text-primary hover:bg-primary hover:text-white'
                }`}
              >
                <span>
                  {method.featured
                    ? `Pilih ${method.id} + Bonus`
                    : `Daftar ${method.id}`}
                </span>
                <ArrowRight size={16} />
              </button>
            </article>
          ))}
        </div>

        {/* Showcase Paket Bonus Mobil Remot (Persuasive Upsell) */}
        <div className="mt-10 rounded-3xl border border-accent/25 bg-gradient-to-br from-amber-50/70 via-surface-bright to-primary/[0.04] p-5 shadow-soft sm:mt-14 sm:rounded-[36px] sm:p-8 lg:p-10">
          <div className="flex flex-col justify-between gap-4 border-b border-surface-high pb-6 lg:flex-row lg:items-end">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-accent/15 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-accent">
                <Gift size={15} />
                <span>Hadiah Spesial Ring / Klamp &amp; Sealer / Lem</span>
              </div>
              <h3 className="mt-3 text-2xl font-bold text-on-surface sm:text-3xl">
                Buat Si Kecil Lebih Berani dengan Bonus Mobil Remot!
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-on-surface-variant sm:text-base">
                Hadiah mainan impian membuat anak lebih antusias sebelum tindakan dan pulang dengan senyum bangga. Cukup tambah sedikit dari paket standar, anak langsung membawa pulang Mobil Remot!
              </p>
            </div>

            <div className="flex flex-col items-start gap-2.5 lg:items-end">
              <div className="inline-flex rounded-full border border-surface-high bg-white p-1 shadow-xs">
                {BONUS_METHODS.map((metode) => {
                  const active = selectedBonusMethod === metode
                  return (
                    <button
                      key={metode}
                      type="button"
                      onClick={() => setSelectedBonusMethod(metode)}
                      className={`rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm ${
                        active
                          ? 'bg-primary text-white shadow-xs'
                          : 'text-on-surface-variant hover:text-primary'
                      }`}
                    >
                      {metode}
                    </button>
                  )
                })}
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
                <ShieldCheck size={15} className="shrink-0" />
                <span>Semua Paket Include Celana Dalam Sunat</span>
              </div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            {activeBonuses.map((bonus) => {
              const isRecommended = bonus.recommended
              const hasCar = Boolean(bonus.image)
              return (
                <article
                  key={bonus.id}
                  className={`relative flex flex-col overflow-hidden rounded-3xl border transition-all duration-300 hover:-translate-y-0.5 ${
                    isRecommended
                      ? 'border-2 border-accent bg-white shadow-lg ring-4 ring-accent/10'
                      : hasCar
                        ? 'border-primary/35 bg-white shadow-soft'
                        : 'border-surface-high bg-white/80'
                  }`}
                >
                  {/* Visual Header */}
                  {hasCar ? (
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-low">
                      <img
                        src={bonus.image}
                        alt={bonus.title}
                        className="h-full w-full object-cover object-center transition duration-500 hover:scale-105"
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.onerror = null
                          e.currentTarget.src = rcCarFallbackImage
                        }}
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                      <span
                        className={`absolute left-3 top-3 inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-bold text-white shadow-sm ${
                          isRecommended ? 'bg-accent' : 'bg-primary'
                        }`}
                      >
                        {isRecommended && <Star size={12} className="fill-white" />}
                        <span>{bonus.badge}</span>
                      </span>
                      <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-on-surface backdrop-blur-sm">
                        {bonus.diffText}
                      </span>
                    </div>
                  ) : (
                    <div className="flex aspect-[16/10] w-full flex-col items-center justify-center bg-surface-low p-6 text-center">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-secondary shadow-xs">
                        <ShieldCheck size={24} />
                      </span>
                      <p className="mt-3 text-sm font-bold text-on-surface">Paket Standar</p>
                      <p className="mt-1 text-xs text-on-surface-variant">
                        Fokus layanan medis + Celana Dalam Sunat
                      </p>
                    </div>
                  )}

                  {/* Body */}
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="flex items-baseline justify-between gap-2">
                      <h4 className="text-lg font-bold text-on-surface">{bonus.title}</h4>
                    </div>

                    <div className="mt-2 flex items-baseline gap-2">
                      <span
                        className={`text-2xl font-extrabold ${
                          isRecommended ? 'text-accent' : 'text-primary'
                        }`}
                      >
                        {bonus.priceFormatted}
                      </span>
                      <span className="text-xs text-on-surface-variant">
                        / {selectedBonusMethod}
                      </span>
                    </div>

                    <p className="mt-2.5 text-xs leading-relaxed text-on-surface-variant sm:text-sm">
                      {bonus.description}
                    </p>

                    <ul className="mt-4 space-y-2 text-xs font-medium text-on-surface sm:text-sm">
                      <li className="flex items-center gap-2">
                        <Check size={15} className="shrink-0 text-primary" />
                        <span>Metode {selectedBonusMethod} Steril</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check size={15} className="shrink-0 text-primary" />
                        <span>Include Celana Dalam Sunat</span>
                      </li>
                      {hasCar ? (
                        <li className="flex items-center gap-2 font-semibold text-accent">
                          <Gift size={15} className="shrink-0" />
                          <span>
                            {bonus.id === 'mobil-remot-sedang'
                              ? 'Bonus Mobil Remot Ukuran Sedang'
                              : 'Bonus Mobil Remot'}
                          </span>
                        </li>
                      ) : (
                        <li className="flex items-center gap-2 text-on-surface-variant">
                          <span className="inline-block h-3.5 w-3.5 shrink-0 text-center">—</span>
                          <span>Tanpa bonus mobil remot</span>
                        </li>
                      )}
                    </ul>

                    <button
                      type="button"
                      onClick={() => handleChoose(selectedBonusMethod, bonus.id)}
                      className={`mt-6 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition ${
                        isRecommended
                          ? 'bg-accent text-white shadow-soft hover:bg-accent-container'
                          : hasCar
                            ? 'bg-primary text-white shadow-soft hover:bg-primary-container'
                            : 'border border-surface-high bg-surface text-on-surface hover:border-primary hover:text-primary'
                      }`}
                    >
                      <span>Pilih {selectedBonusMethod}</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </article>
              )
            })}
          </div>

          <p className="mt-5 text-center text-xs text-on-surface-variant sm:text-sm">
            * Bonus Mobil Remot berlaku untuk metode <strong>Ring / Klamp</strong> dan{' '}
            <strong>Sealer / Lem</strong>. Untuk metode{' '}
            <strong>Manual / Jahit (Rp 450.000)</strong> sudah termasuk Celana Dalam Sunat tanpa bonus mobil-mobilan.
          </p>
        </div>
      </div>
    </section>
  )
}
