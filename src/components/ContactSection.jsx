import { useState } from 'react'
import { MapPin, Phone, Send, ShieldCheck } from 'lucide-react'
import { contact, whatsappBase, whatsappTemplate } from '../data/clinicData'

const servicesOptions = ['Sunat Modern', 'Perawatan Luka Modern', 'Konsultasi Homecare']

export default function ContactSection() {
  const [service, setService] = useState(servicesOptions[0])
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')

  const prefill = whatsappTemplate(service)

  return (
    <section id="contact" className="py-16 sm:py-20">
      <div className="mx-auto grid max-w-container-max gap-10 px-6 lg:grid-cols-[0.9fr_0.7fr]">
        <div className="space-y-8 rounded-[32px] border border-outline-variant/30 bg-surface-bright p-8 shadow-sm">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-secondary">Kontak & Layanan</p>
            <h2 className="mt-3 text-3xl font-semibold text-on-surface sm:text-4xl">Hubungi Kami untuk Jadwal dan Konsultasi</h2>
          </div>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <MapPin size={22} className="text-primary" />
              <div>
                <p className="font-semibold text-on-surface">Alamat Klinik</p>
                <p className="text-sm text-on-surface-variant">{contact.address}</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Phone size={22} className="text-primary" />
              <div>
                <p className="font-semibold text-on-surface">Jam Operasional</p>
                <p className="text-sm text-on-surface-variant">{contact.hours}</p>
              </div>
            </div>
            <div className="rounded-3xl bg-surface-low p-6">
              <p className="font-semibold text-on-surface">Area Homecare</p>
              <ul className="mt-3 space-y-2 text-sm text-on-surface-variant">
                {contact.coverage.map((area) => (
                  <li key={area}>• {area}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="rounded-[32px] border border-surface-high bg-surface-low p-8 shadow-soft">
          <div className="mb-6 inline-flex items-center gap-3 rounded-full bg-surface-container-high px-4 py-2 text-sm font-semibold text-primary">
            <ShieldCheck size={18} />
            Konsultasi Personal
          </div>
          <div className="space-y-5">
            <label className="block text-sm font-semibold text-on-surface">Layanan Pilihan</label>
            <select
              className="w-full rounded-2xl border border-surface-high bg-white px-4 py-3 text-sm text-on-surface outline-none transition focus:border-primary"
              value={service}
              onChange={(event) => setService(event.target.value)}
            >
              {servicesOptions.map((option) => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
            <label className="block text-sm font-semibold text-on-surface">Nama Anda</label>
            <input
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Contoh: Bapak Joko"
              className="w-full rounded-2xl border border-surface-high bg-white px-4 py-3 text-sm text-on-surface outline-none transition focus:border-primary"
            />
            <label className="block text-sm font-semibold text-on-surface">Pesan Singkat</label>
            <textarea
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Tuliskan kebutuhan singkat atau jadwal preferensi Anda"
              className="h-32 w-full rounded-2xl border border-surface-high bg-white px-4 py-3 text-sm text-on-surface outline-none transition focus:border-primary"
            />
            <a
              href={`${whatsappBase}?text=${encodeURIComponent(`Halo Klinik Utama, saya ${name || 'ingin'} menanyakan tentang layanan ${service}. ${message}`)}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-secondary px-6 py-3 text-sm font-semibold text-on-secondary transition hover:bg-secondary-container"
            >
              <Send size={18} />
              Kirim ke WhatsApp
            </a>
          </div>
        </div>
      </div>
      <div className="mt-10 rounded-[32px] border border-surface-high bg-surface-bright px-8 py-6 text-sm text-on-surface-variant">
        {contact.disclaimer}
      </div>
    </section>
  )
}
