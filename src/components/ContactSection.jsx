import { useState } from 'react'
import { HeartPulse, MapPin, MessageCircle, Phone, Scissors, Send, ShieldCheck } from 'lucide-react'
import { contact } from '../data/clinicData'
import {
  buildPerawatanLukaWhatsAppUrl,
  formatCurrentDateTimeWIB,
  recordScheduleToSpreadsheet,
} from '../utils/spreadsheet'

export default function ContactSection({ onOpenConsult }) {
  const [selectedService, setSelectedService] = useState('Sunat Modern')

  const handleAction = () => {
    if (selectedService === 'Sunat Modern') {
      onOpenConsult('sunat-form')
      return
    }

    const nowInfo = formatCurrentDateTimeWIB()
    const waUrl = buildPerawatanLukaWhatsAppUrl()
    recordScheduleToSpreadsheet({
      jenisLayanan: 'Perawatan Luka',
      nama: 'Konsultasi Langsung (WhatsApp)',
      tanggalPelaksanaan: nowInfo.tanggal,
      waktuPelaksanaan: nowInfo.waktu,
      status: 'Konsultasi Langsung WA',
    })
    window.open(waUrl, '_blank', 'noopener,noreferrer')
  }

  return (
    <section id="contact" className="overflow-hidden py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-container-max px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[0.95fr_0.85fr] lg:gap-10">
          {/* Info Klinik */}
          <div className="space-y-6 rounded-3xl border border-outline-variant/30 bg-surface-bright p-5 shadow-sm sm:space-y-8 sm:rounded-[32px] sm:p-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary sm:text-sm">
                Kontak &amp; Layanan
              </p>
              <h2 className="mt-2.5 text-2xl font-semibold text-on-surface sm:mt-3 sm:text-3xl lg:text-4xl">
                Hubungi Kami untuk Jadwal dan Konsultasi
              </h2>
            </div>

            <div className="space-y-5 sm:space-y-6">
              <div className="flex items-start gap-3.5 sm:gap-4">
                <MapPin size={22} className="mt-0.5 shrink-0 text-primary" />
                <div>
                  <p className="font-semibold text-on-surface">Alamat</p>
                  <p className="mt-0.5 text-sm leading-relaxed text-on-surface-variant">
                    {contact.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 sm:gap-4">
                <Phone size={22} className="mt-0.5 shrink-0 text-primary" />
                <div>
                  <p className="font-semibold text-on-surface">Jam Operasional</p>
                  <p className="mt-0.5 text-sm leading-relaxed text-on-surface-variant">
                    {contact.hours}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-surface-low p-5 sm:rounded-3xl sm:p-6">
                <p className="font-semibold text-on-surface">Area Homecare</p>
                <ul className="mt-2.5 space-y-1.5 text-sm text-on-surface-variant sm:mt-3 sm:space-y-2">
                  {contact.coverage.map((area) => (
                    <li key={area}>• {area}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Card Konsultasi & Pendaftaran WhatsApp */}
          <div className="flex flex-col justify-between rounded-3xl border border-surface-high bg-surface-low p-5 shadow-soft sm:rounded-[32px] sm:p-8">
            <div>
              <div className="mb-5 inline-flex items-center gap-2.5 rounded-full bg-surface-container-high px-4 py-2 text-xs font-semibold text-primary sm:mb-6 sm:text-sm">
                <ShieldCheck size={18} className="shrink-0" />
                <span>Konsultasi Personal WhatsApp</span>
              </div>

              <h3 className="text-xl font-bold text-on-surface sm:text-2xl">
                Layanan Apa yang Anda Butuhkan?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-on-surface-variant">
                Pilih layanan di bawah ini. Untuk Sunat Modern Anda dapat mengisi formulir jadwal lengkap, sedangkan untuk Perawatan Luka Anda langsung terhubung dengan Admin.
              </p>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setSelectedService('Sunat Modern')}
                  className={`flex flex-col items-start rounded-2xl border-2 p-4 text-left transition ${
                    selectedService === 'Sunat Modern'
                      ? 'border-primary bg-white shadow-sm'
                      : 'border-surface-high bg-white/60 hover:border-primary/40'
                  }`}
                >
                  <Scissors
                    size={22}
                    className={
                      selectedService === 'Sunat Modern'
                        ? 'text-primary'
                        : 'text-on-surface-variant'
                    }
                  />
                  <span className="mt-2.5 text-sm font-bold text-on-surface sm:text-base">
                    Sunat Modern
                  </span>
                  <span className="mt-1 text-xs leading-relaxed text-on-surface-variant">
                    Pilih metode, bonus Mobil Remot, jadwal, ukuran celana &amp; obat.
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedService('Perawatan Luka')}
                  className={`flex flex-col items-start rounded-2xl border-2 p-4 text-left transition ${
                    selectedService === 'Perawatan Luka'
                      ? 'border-secondary bg-white shadow-sm'
                      : 'border-surface-high bg-white/60 hover:border-secondary/40'
                  }`}
                >
                  <HeartPulse
                    size={22}
                    className={
                      selectedService === 'Perawatan Luka'
                        ? 'text-secondary'
                        : 'text-on-surface-variant'
                    }
                  />
                  <span className="mt-2.5 text-sm font-bold text-on-surface sm:text-base">
                    Perawatan Luka
                  </span>
                  <span className="mt-1 text-xs leading-relaxed text-on-surface-variant">
                    Langsung konsultasi ke WhatsApp Admin tanpa daftar formulir.
                  </span>
                </button>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <button
                type="button"
                onClick={handleAction}
                className={`inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-semibold text-white shadow-soft transition sm:text-base ${
                  selectedService === 'Sunat Modern'
                    ? 'bg-primary hover:bg-primary-container'
                    : 'bg-secondary hover:bg-secondary-container'
                }`}
              >
                {selectedService === 'Sunat Modern' ? (
                  <>
                    <Send size={18} className="shrink-0" />
                    <span>Isi Daftar Sunat Modern &amp; Kirim WhatsApp</span>
                  </>
                ) : (
                  <>
                    <MessageCircle size={18} className="shrink-0" />
                    <span>Langsung Konsultasi ke WhatsApp Admin</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-surface-high bg-surface-bright px-5 py-4 text-xs leading-relaxed text-on-surface-variant sm:mt-10 sm:rounded-[32px] sm:px-8 sm:py-6 sm:text-sm">
          {contact.disclaimer}
        </div>
      </div>
    </section>
  )
}
