import { useEffect, useState } from 'react'
import {
  ArrowLeft,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  ExternalLink,
  Gift,
  HeartPulse,
  MessageCircle,
  Scissors,
  Send,
  ShieldCheck,
  Sparkles,
  Star,
  X,
} from 'lucide-react'
import {
  getSunatPackageSelection,
  rcCarFallbackImage,
  rcCarTemplateImages,
  sunatMethodPackages,
} from '../data/clinicData'
import {
  buildPerawatanLukaWhatsAppUrl,
  buildSunatWhatsAppMessage,
  buildSunatWhatsAppUrl,
  formatCurrentDateTimeWIB,
  formatHariTanggal,
  recordScheduleToSpreadsheet,
} from '../utils/spreadsheet'

const UKURAN_OPTIONS = ['S', 'M', 'L', 'XL', 'XXL', 'Custom']
const OBAT_OPTIONS = ['Pil', 'Sirup']
const METODE_LIST = Object.values(sunatMethodPackages)

const INITIAL_FORM = {
  nama: '',
  alamat: '',
  umur: '',
  tanggalSunat: '',
  jamSunat: '',
  beratBadan: '',
  ukuranCelana: 'M',
  ukuranCelanaCustom: '',
  obat: 'Sirup',
  metodeSunat: 'Ring / Klamp',
  bonusId: 'mobil-remot-sedang',
}

export default function WhatsAppConsultModal({
  isOpen,
  onClose,
  initialStep = 'choose',
  initialPrefill = null,
}) {
  const [step, setStep] = useState(initialStep)
  const [form, setForm] = useState(() => ({
    ...INITIAL_FORM,
    ...(initialPrefill?.metodeSunat ? { metodeSunat: initialPrefill.metodeSunat } : {}),
    ...(initialPrefill?.bonusId ? { bonusId: initialPrefill.bonusId } : {}),
  }))
  const [errors, setErrors] = useState({})
  const [waResult, setWaResult] = useState({ url: '', preview: '', service: '' })

  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = prevOverflow
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const { methodPkg, bonus } = getSunatPackageSelection(form.metodeSunat, form.bonusId)

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[key]
        return next
      })
    }
  }

  const handleSelectMethod = (metodeId) => {
    const nextPkg = sunatMethodPackages[metodeId]
    setForm((prev) => ({
      ...prev,
      metodeSunat: metodeId,
      bonusId: nextPkg?.supportsBonus ? prev.bonusId || 'mobil-remot-sedang' : 'tanpa-hadiah',
    }))
    if (errors.metodeSunat) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next.metodeSunat
        return next
      })
    }
  }

  const handleUpgradeToBonusMethod = (targetMethod = 'Ring / Klamp') => {
    setForm((prev) => ({
      ...prev,
      metodeSunat: targetMethod,
      bonusId: 'mobil-remot-sedang',
    }))
  }

  const handleSelectPerawatanLuka = () => {
    const waUrl = buildPerawatanLukaWhatsAppUrl()
    const nowInfo = formatCurrentDateTimeWIB()

    recordScheduleToSpreadsheet({
      jenisLayanan: 'Perawatan Luka',
      nama: 'Konsultasi Langsung (WhatsApp)',
      tanggalPelaksanaan: nowInfo.tanggal,
      waktuPelaksanaan: nowInfo.waktu,
      status: 'Konsultasi Langsung WA',
    })

    window.open(waUrl, '_blank', 'noopener,noreferrer')
    setWaResult({
      url: waUrl,
      preview:
        'Anda langsung diarahkan ke WhatsApp Admin Super Ring Baskoro untuk konsultasi Perawatan Luka.',
      service: 'Perawatan Luka',
    })
    setStep('done')
  }

  const validateSunatForm = () => {
    const nextErrors = {}
    if (!form.nama.trim()) nextErrors.nama = 'Nama pasien wajib diisi.'
    if (!form.alamat.trim()) nextErrors.alamat = 'Alamat lengkap wajib diisi.'
    if (!form.umur.trim()) nextErrors.umur = 'Umur pasien wajib diisi.'
    if (!form.tanggalSunat) nextErrors.tanggalSunat = 'Tanggal sunat wajib dipilih.'
    if (!form.jamSunat) nextErrors.jamSunat = 'Jam sunat wajib dipilih.'
    if (!form.beratBadan.trim()) nextErrors.beratBadan = 'Berat badan wajib diisi.'
    if (form.ukuranCelana === 'Custom' && !form.ukuranCelanaCustom.trim()) {
      nextErrors.ukuranCelanaCustom = 'Tuliskan ukuran celana dalam sunat.'
    }
    if (!form.obat) nextErrors.obat = 'Pilih jenis obat (Pil/Sirup).'
    if (!form.metodeSunat) nextErrors.metodeSunat = 'Pilih metode sunat.'

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmitSunat = (e) => {
    e.preventDefault()
    if (!validateSunatForm()) return

    const selection = getSunatPackageSelection(form.metodeSunat, form.bonusId)
    const enrichedForm = {
      ...form,
      bonusLabel: selection.bonus.whatsappLabel,
      estimasiHarga: selection.bonus.priceFormatted,
    }

    const waUrl = buildSunatWhatsAppUrl(enrichedForm)
    const messagePreview = buildSunatWhatsAppMessage(enrichedForm)
    const ukuranFinal =
      form.ukuranCelana === 'Custom'
        ? form.ukuranCelanaCustom.trim()
        : form.ukuranCelana

    recordScheduleToSpreadsheet({
      jenisLayanan: 'Sunat Modern',
      nama: form.nama.trim(),
      tanggalPelaksanaan: formatHariTanggal(form.tanggalSunat),
      waktuPelaksanaan: `${form.jamSunat} WIB`,
      alamat: form.alamat.trim(),
      umur: form.umur.trim(),
      beratBadan: `${form.beratBadan.trim()} kg`,
      ukuranCelana: ukuranFinal,
      obat: form.obat,
      metodeSunat: form.metodeSunat,
      jenisBonus: selection.bonus.includeText,
      estimasiHarga: selection.bonus.priceFormatted,
      status: 'Menunggu Konfirmasi WA',
    })

    window.open(waUrl, '_blank', 'noopener,noreferrer')
    setWaResult({
      url: waUrl,
      preview: messagePreview,
      service: 'Sunat Modern',
    })
    setStep('done')
  }

  const formattedTanggalPreview = form.tanggalSunat
    ? formatHariTanggal(form.tanggalSunat)
    : ''

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-black/55 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="wa-modal-title"
    >
      <div
        className="flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-3xl bg-surface-bright shadow-2xl sm:max-w-2xl sm:rounded-[32px]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-surface-high bg-surface px-4 py-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-2.5">
            {step === 'sunat-form' && (
              <button
                type="button"
                onClick={() => setStep('choose')}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-surface-high bg-white text-on-surface transition hover:border-primary hover:text-primary"
                aria-label="Kembali pilih layanan"
              >
                <ArrowLeft size={18} />
              </button>
            )}
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-secondary">
                Konsultasi WhatsApp
              </p>
              <h3
                id="wa-modal-title"
                className="truncate text-base font-bold text-on-surface sm:text-lg"
              >
                {step === 'choose' && 'Pilih Layanan yang Dibutuhkan'}
                {step === 'sunat-form' && 'Formulir Pendaftaran Sunat Modern'}
                {step === 'done' && 'Terhubung ke WhatsApp Admin'}
              </h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-surface-high bg-white text-on-surface transition hover:bg-surface-low"
            aria-label="Tutup modal"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-6">
          {step === 'choose' && (
            <div className="space-y-4">
              <p className="text-sm leading-relaxed text-on-surface-variant">
                Silakan pilih layanan medis yang Anda butuhkan agar kami dapat menyiapkan pesan konsultasi ke admin dengan tepat:
              </p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setStep('sunat-form')}
                  className="group flex flex-col items-start rounded-2xl border-2 border-surface-high bg-surface p-5 text-left transition hover:border-primary hover:bg-primary/5"
                >
                  <span className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-white">
                    <Scissors size={24} />
                  </span>
                  <span className="text-base font-bold text-on-surface sm:text-lg">
                    Sunat Modern
                  </span>
                  <span className="mt-1.5 text-xs leading-relaxed text-on-surface-variant sm:text-sm">
                    Pilih metode (Ring/Klamp, Sealer/Lem, Manual/Jahit), bonus Mobil Remot, jadwal &amp; data pasien, lalu kirim ke WhatsApp admin.
                  </span>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
                    Isi Daftar Sunat Modern &rarr;
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleSelectPerawatanLuka}
                  className="group flex flex-col items-start rounded-2xl border-2 border-surface-high bg-surface p-5 text-left transition hover:border-secondary hover:bg-secondary/5"
                >
                  <span className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary/10 text-secondary transition group-hover:bg-secondary group-hover:text-white">
                    <HeartPulse size={24} />
                  </span>
                  <span className="text-base font-bold text-on-surface sm:text-lg">
                    Perawatan Luka
                  </span>
                  <span className="mt-1.5 text-xs leading-relaxed text-on-surface-variant sm:text-sm">
                    Langsung terhubung ke nomor WhatsApp Admin tanpa perlu mengisi daftar formulir sehingga bisa langsung konsultasi.
                  </span>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-secondary">
                    Langsung Konsultasi WhatsApp &rarr;
                  </span>
                </button>
              </div>
            </div>
          )}

          {step === 'sunat-form' && (
            <form id="sunat-booking-form" onSubmit={handleSubmitSunat} className="space-y-5">
              <div className="rounded-2xl bg-primary/5 px-4 py-3 text-xs leading-relaxed text-primary sm:text-sm">
                Lengkapi data pasien serta pilih metode &amp; paket bonus yang diinginkan. Semua paket sudah termasuk <strong>Celana Dalam Sunat</strong>.
              </div>

              {/* Nama & Umur */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="sunat-nama" className="mb-1.5 block text-xs font-semibold text-on-surface sm:text-sm">
                    Nama Pasien <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="sunat-nama"
                    type="text"
                    value={form.nama}
                    onChange={(e) => updateField('nama', e.target.value)}
                    placeholder="Contoh: Ananda Rizky"
                    className="min-h-[44px] w-full rounded-xl border border-surface-high bg-white px-3.5 py-2.5 text-sm text-on-surface outline-none transition focus:border-primary"
                  />
                  {errors.nama && <p className="mt-1 text-xs text-red-600">{errors.nama}</p>}
                </div>

                <div>
                  <label htmlFor="sunat-umur" className="mb-1.5 block text-xs font-semibold text-on-surface sm:text-sm">
                    Umur <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="sunat-umur"
                    type="text"
                    value={form.umur}
                    onChange={(e) => updateField('umur', e.target.value)}
                    placeholder="Contoh: 7 tahun"
                    className="min-h-[44px] w-full rounded-xl border border-surface-high bg-white px-3.5 py-2.5 text-sm text-on-surface outline-none transition focus:border-primary"
                  />
                  {errors.umur && <p className="mt-1 text-xs text-red-600">{errors.umur}</p>}
                </div>
              </div>

              {/* Alamat */}
              <div>
                <label htmlFor="sunat-alamat" className="mb-1.5 block text-xs font-semibold text-on-surface sm:text-sm">
                  Alamat Lengkap <span className="text-red-600">*</span>
                </label>
                <textarea
                  id="sunat-alamat"
                  rows={2}
                  value={form.alamat}
                  onChange={(e) => updateField('alamat', e.target.value)}
                  placeholder="Contoh: Dusun III, Desa Lubuk Mukti (Depan masjid Al-Muhajirin)"
                  className="w-full rounded-xl border border-surface-high bg-white px-3.5 py-2.5 text-sm text-on-surface outline-none transition focus:border-primary"
                />
                {errors.alamat && <p className="mt-1 text-xs text-red-600">{errors.alamat}</p>}
              </div>

              {/* Hari/tanggal sunat dan jam sunat */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="sunat-tanggal" className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-on-surface sm:text-sm">
                    <Calendar size={15} className="text-primary" />
                    <span>Hari / Tanggal Sunat <span className="text-red-600">*</span></span>
                  </label>
                  <input
                    id="sunat-tanggal"
                    type="date"
                    value={form.tanggalSunat}
                    onChange={(e) => updateField('tanggalSunat', e.target.value)}
                    className="min-h-[44px] w-full rounded-xl border border-surface-high bg-white px-3.5 py-2.5 text-sm text-on-surface outline-none transition focus:border-primary"
                  />
                  {formattedTanggalPreview && (
                    <p className="mt-1 text-xs font-medium text-primary">
                      Jadwal: {formattedTanggalPreview}
                    </p>
                  )}
                  {errors.tanggalSunat && (
                    <p className="mt-1 text-xs text-red-600">{errors.tanggalSunat}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="sunat-jam" className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-on-surface sm:text-sm">
                    <Clock size={15} className="text-primary" />
                    <span>Jam Sunat (WIB) <span className="text-red-600">*</span></span>
                  </label>
                  <input
                    id="sunat-jam"
                    type="time"
                    value={form.jamSunat}
                    onChange={(e) => updateField('jamSunat', e.target.value)}
                    className="min-h-[44px] w-full rounded-xl border border-surface-high bg-white px-3.5 py-2.5 text-sm text-on-surface outline-none transition focus:border-primary"
                  />
                  {errors.jamSunat && (
                    <p className="mt-1 text-xs text-red-600">{errors.jamSunat}</p>
                  )}
                </div>
              </div>

              {/* Berat Badan & Ukuran Celana Dalam Sunat */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="sunat-bb" className="mb-1.5 block text-xs font-semibold text-on-surface sm:text-sm">
                    Berat Badan (kg) <span className="text-red-600">*</span>
                  </label>
                  <div className="relative">
                    <input
                      id="sunat-bb"
                      type="text"
                      inputMode="decimal"
                      value={form.beratBadan}
                      onChange={(e) => updateField('beratBadan', e.target.value)}
                      placeholder="Contoh: 24"
                      className="min-h-[44px] w-full rounded-xl border border-surface-high bg-white px-3.5 py-2.5 pr-12 text-sm text-on-surface outline-none transition focus:border-primary"
                    />
                    <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-on-surface-variant">
                      kg
                    </span>
                  </div>
                  {errors.beratBadan && (
                    <p className="mt-1 text-xs text-red-600">{errors.beratBadan}</p>
                  )}
                </div>

                <div>
                  <span className="mb-1.5 block text-xs font-semibold text-on-surface sm:text-sm">
                    Ukuran Celana Dalam Sunat <span className="text-red-600">*</span>
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {UKURAN_OPTIONS.map((ukuran) => {
                      const active = form.ukuranCelana === ukuran
                      return (
                        <button
                          key={ukuran}
                          type="button"
                          onClick={() => updateField('ukuranCelana', ukuran)}
                          className={`min-h-[40px] rounded-xl border px-2 py-2 text-xs font-semibold transition sm:text-sm ${
                            active
                              ? 'border-primary bg-primary text-white shadow-sm'
                              : 'border-surface-high bg-white text-on-surface hover:border-primary/50'
                          }`}
                        >
                          {ukuran}
                        </button>
                      )
                    })}
                  </div>
                  {form.ukuranCelana === 'Custom' && (
                    <input
                      type="text"
                      value={form.ukuranCelanaCustom}
                      onChange={(e) => updateField('ukuranCelanaCustom', e.target.value)}
                      placeholder="Tuliskan ukuran (misal: XXXL / No. 32)"
                      className="mt-2 min-h-[40px] w-full rounded-xl border border-surface-high bg-white px-3.5 py-2 text-sm text-on-surface outline-none transition focus:border-primary"
                    />
                  )}
                  {errors.ukuranCelanaCustom && (
                    <p className="mt-1 text-xs text-red-600">{errors.ukuranCelanaCustom}</p>
                  )}
                </div>
              </div>

              {/* Obat pil/sirup */}
              <div>
                <span className="mb-1.5 block text-xs font-semibold text-on-surface sm:text-sm">
                  Obat (Pil / Sirup) <span className="text-red-600">*</span>
                </span>
                <div className="grid grid-cols-2 gap-3">
                  {OBAT_OPTIONS.map((obat) => {
                    const active = form.obat === obat
                    return (
                      <button
                        key={obat}
                        type="button"
                        onClick={() => updateField('obat', obat)}
                        className={`min-h-[44px] rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
                          active
                            ? 'border-primary bg-primary text-white shadow-sm'
                            : 'border-surface-high bg-white text-on-surface hover:border-primary/50'
                        }`}
                      >
                        {obat}
                      </button>
                    )
                  })}
                </div>
                {errors.obat && <p className="mt-1 text-xs text-red-600">{errors.obat}</p>}
              </div>

              {/* Langkah 1: Metode sunat */}
              <div>
                <span className="mb-2 block text-xs font-semibold text-on-surface sm:text-sm">
                  Pilih Metode Sunat <span className="text-red-600">*</span>
                </span>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {METODE_LIST.map((item) => {
                    const active = form.metodeSunat === item.id
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelectMethod(item.id)}
                        className={`relative flex flex-col items-start rounded-2xl border-2 p-3.5 text-left transition ${
                          active
                            ? 'border-primary bg-primary/[0.06] shadow-sm'
                            : 'border-surface-high bg-white hover:border-primary/40'
                        }`}
                      >
                        <div className="flex w-full items-center justify-between gap-2">
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
                              item.supportsBonus
                                ? 'bg-accent/15 text-accent'
                                : 'bg-surface-low text-on-surface-variant'
                            }`}
                          >
                            {item.badge}
                          </span>
                          {active && (
                            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-primary text-white">
                              <Check size={12} />
                            </span>
                          )}
                        </div>
                        <span className="mt-2 text-sm font-bold text-on-surface">
                          {item.label}
                        </span>
                        <span className="mt-0.5 text-xs font-bold text-primary">
                          {item.priceLabel}
                        </span>
                        <span className="mt-1 text-[11px] leading-snug text-on-surface-variant">
                          {item.shortDesc}
                        </span>
                      </button>
                    )
                  })}
                </div>
                {errors.metodeSunat && (
                  <p className="mt-1 text-xs text-red-600">{errors.metodeSunat}</p>
                )}
              </div>

              {/* Langkah 2: Pilihan Bonus Hadiah Sunat */}
              <div className="rounded-2xl border border-surface-high bg-surface p-4">
                {methodPkg.supportsBonus ? (
                  <div>
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-accent sm:text-sm">
                          <Gift size={16} />
                          <span>Pilih Paket Bonus Si Kecil</span>
                        </p>
                        <p className="mt-0.5 text-xs text-on-surface-variant">
                          Mayoritas orang tua memilih paket dengan Mobil Remot agar anak semangat &amp; tidak takut!
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      {methodPkg.bonuses.map((item) => {
                        const active = bonus.id === item.id
                        const hasImage = Boolean(item.image)
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => updateField('bonusId', item.id)}
                            className={`group relative flex flex-col overflow-hidden rounded-2xl border-2 text-left transition ${
                              active
                                ? item.recommended
                                  ? 'border-accent bg-amber-50/70 shadow-md ring-2 ring-accent/20'
                                  : 'border-primary bg-white shadow-md ring-2 ring-primary/15'
                                : 'border-surface-high bg-white hover:border-primary/40'
                            }`}
                          >
                            {hasImage ? (
                              <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-low">
                                <img
                                  src={item.image}
                                  alt={item.title}
                                  className="h-full w-full object-cover object-center transition duration-300 group-hover:scale-105"
                                  onError={(e) => {
                                    e.currentTarget.onerror = null
                                    e.currentTarget.src = rcCarFallbackImage
                                  }}
                                />
                                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                                <span
                                  className={`absolute left-2 top-2 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold text-white ${
                                    item.recommended ? 'bg-accent' : 'bg-primary'
                                  }`}
                                >
                                  {item.recommended && <Star size={10} className="fill-white" />}
                                  <span>{item.badge}</span>
                                </span>
                                <span className="absolute bottom-1.5 left-2 rounded-full bg-white/95 px-2 py-0.5 text-[10px] font-bold text-on-surface">
                                  {item.diffText}
                                </span>
                              </div>
                            ) : (
                              <div className="flex aspect-[16/10] w-full flex-col items-center justify-center bg-surface-low px-3 text-center">
                                <ShieldCheck size={22} className="text-secondary" />
                                <span className="mt-1.5 text-[11px] font-bold text-on-surface">
                                  Paket Standar
                                </span>
                                <span className="mt-0.5 text-[10px] text-on-surface-variant">
                                  Tanpa Mobil Remot
                                </span>
                              </div>
                            )}

                            <div className="flex flex-1 flex-col justify-between p-3">
                              <div>
                                <div className="flex items-start justify-between gap-1.5">
                                  <p className="text-xs font-bold leading-snug text-on-surface sm:text-sm">
                                    {item.title}
                                  </p>
                                  <span
                                    className={`mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                                      active
                                        ? item.recommended
                                          ? 'border-accent bg-accent text-white'
                                          : 'border-primary bg-primary text-white'
                                        : 'border-outline/40 bg-white'
                                    }`}
                                  >
                                    {active && <Check size={10} />}
                                  </span>
                                </div>
                                <p className="mt-1 text-[11px] leading-snug text-on-surface-variant">
                                  {item.includeText}
                                </p>
                              </div>

                              <p
                                className={`mt-2.5 text-sm font-extrabold sm:text-base ${
                                  item.recommended ? 'text-accent' : 'text-primary'
                                }`}
                              >
                                {item.priceFormatted}
                              </p>
                            </div>
                          </button>
                        )
                      })}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3 rounded-xl border border-surface-high bg-white p-3.5">
                      <div className="flex items-start gap-2.5">
                        <ShieldCheck size={18} className="mt-0.5 shrink-0 text-primary" />
                        <div>
                          <p className="text-xs font-bold text-on-surface sm:text-sm">
                            Paket {methodPkg.label}: {bonus.priceFormatted}
                          </p>
                          <p className="mt-0.5 text-xs text-on-surface-variant">
                            Sudah termasuk <strong>Celana Dalam Sunat</strong>. Pada metode{' '}
                            <strong>{methodPkg.label}</strong> tidak tersedia bonus mobil remot.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Persuasive Upsell Box */}
                    <div className="flex flex-col items-start gap-3 rounded-xl border border-accent/30 bg-gradient-to-r from-amber-50 to-white p-3.5 sm:flex-row sm:items-center">
                      <img
                        src={rcCarTemplateImages.mobilRemotSedang}
                        alt="Bonus Mobil Remot"
                        className="h-16 w-24 shrink-0 rounded-xl object-cover shadow-xs"
                        onError={(e) => {
                          e.currentTarget.onerror = null
                          e.currentTarget.src = rcCarFallbackImage
                        }}
                      />
                      <div className="min-w-0 flex-1">
                        <p className="flex items-center gap-1 text-xs font-bold text-accent">
                          <Sparkles size={13} />
                          <span>Ingin si kecil pulang bawa Mobil Remot?</span>
                        </p>
                        <p className="mt-0.5 text-[11px] leading-relaxed text-on-surface-variant">
                          Pilih metode <strong>Ring / Klamp</strong> atau <strong>Sealer / Lem</strong> mulai <strong>Rp 850.000</strong> (sudah termasuk Celana Dalam Sunat + Bonus Mobil Remot)!
                        </p>
                        <div className="mt-2 flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => handleUpgradeToBonusMethod('Ring / Klamp')}
                            className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3.5 py-1.5 text-[11px] font-semibold text-white transition hover:bg-accent-container"
                          >
                            <Gift size={12} />
                            <span>Pilih Ring / Klamp + Mobil Remot</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleUpgradeToBonusMethod('Sealer / Lem')}
                            className="inline-flex items-center gap-1.5 rounded-full border border-accent bg-white px-3.5 py-1.5 text-[11px] font-semibold text-accent transition hover:bg-accent hover:text-white"
                          >
                            <Gift size={12} />
                            <span>Pilih Sealer / Lem + Mobil Remot</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </form>
          )}

          {step === 'done' && (
            <div className="space-y-4">
              <div className="flex items-start gap-3 rounded-2xl border border-primary/20 bg-primary/5 p-4">
                <CheckCircle2 size={22} className="mt-0.5 shrink-0 text-primary" />
                <div>
                  <p className="text-sm font-bold text-on-surface sm:text-base">
                    {waResult.service === 'Sunat Modern'
                      ? 'Data Sunat Modern Berhasil Disiapkan & Direkap'
                      : 'Menghubungkan ke WhatsApp Admin'}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-on-surface-variant sm:text-sm">
                    Jika WhatsApp belum terbuka otomatis, tekan tombol hijau di bawah untuk membuka WhatsApp Anda yang mengarah langsung ke nomor Admin.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-surface-high bg-surface p-4">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-secondary">
                  Ringkasan Pesan WhatsApp
                </p>
                <pre className="whitespace-pre-wrap break-words font-sans text-xs leading-relaxed text-on-surface sm:text-sm">
                  {waResult.preview}
                </pre>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href={waResult.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-soft transition hover:bg-primary-container"
                >
                  <MessageCircle size={18} />
                  <span>Buka WhatsApp Sekarang</span>
                  <ExternalLink size={15} />
                </a>
                <button
                  type="button"
                  onClick={() => setStep('choose')}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-surface-high bg-white px-5 py-3 text-sm font-semibold text-on-surface transition hover:bg-surface-low"
                >
                  Pilih Layanan Lain
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Sticky Footer CTA for Sunat Form */}
        {step === 'sunat-form' && (
          <div className="shrink-0 border-t border-surface-high bg-surface px-4 py-3.5 sm:px-6">
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white px-3.5 py-2 text-xs border border-surface-high">
              <div className="min-w-0">
                <span className="font-semibold text-on-surface">{methodPkg.label}</span>
                <span className="mx-1.5 text-on-surface-variant">•</span>
                <span className="text-on-surface-variant">{bonus.includeText}</span>
              </div>
              <span className="text-sm font-extrabold text-primary sm:text-base">
                {bonus.priceFormatted}
              </span>
            </div>
            <button
              type="submit"
              form="sunat-booking-form"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-soft transition hover:bg-primary-container sm:text-base"
            >
              <Send size={18} />
              <span>Rekap Jadwal &amp; Kirim ke WhatsApp Admin</span>
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
