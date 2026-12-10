import { useEffect, useState } from 'react'
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  HeartPulse,
  MessageCircle,
  Scissors,
  Send,
  X,
} from 'lucide-react'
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
const METODE_OPTIONS = ['Jahit', 'Ring', 'Lem']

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
  metodeSunat: 'Ring',
}

export default function WhatsAppConsultModal({ isOpen, onClose, initialStep = 'choose' }) {
  const [step, setStep] = useState(initialStep)
  const [form, setForm] = useState(INITIAL_FORM)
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

    const waUrl = buildSunatWhatsAppUrl(form)
    const messagePreview = buildSunatWhatsAppMessage(form)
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
                    Isi daftar data pasien, jadwal, ukuran celana, obat, &amp; metode sunat (Jahit/Ring/Lem), lalu kirim otomatis ke WhatsApp admin.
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
            <form id="sunat-booking-form" onSubmit={handleSubmitSunat} className="space-y-4">
              <div className="rounded-2xl bg-primary/5 px-4 py-3 text-xs leading-relaxed text-primary sm:text-sm">
                Lengkapi seluruh data di bawah ini. Setelah selesai, data akan otomatis direkap ke jadwal klinik dan membuka WhatsApp Anda menuju nomor Admin.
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

              {/* Metode sunat */}
              <div>
                <span className="mb-1.5 block text-xs font-semibold text-on-surface sm:text-sm">
                  Metode Sunat (Jahit / Ring / Lem) <span className="text-red-600">*</span>
                </span>
                <div className="grid grid-cols-3 gap-2.5">
                  {METODE_OPTIONS.map((metode) => {
                    const active = form.metodeSunat === metode
                    return (
                      <button
                        key={metode}
                        type="button"
                        onClick={() => updateField('metodeSunat', metode)}
                        className={`min-h-[44px] rounded-xl border px-3 py-2.5 text-sm font-semibold transition ${
                          active
                            ? 'border-primary bg-primary text-white shadow-sm'
                            : 'border-surface-high bg-white text-on-surface hover:border-primary/50'
                        }`}
                      >
                        {metode}
                      </button>
                    )
                  })}
                </div>
                {errors.metodeSunat && (
                  <p className="mt-1 text-xs text-red-600">{errors.metodeSunat}</p>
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
