import { FileSpreadsheet, MapPin, Phone } from 'lucide-react'

export default function Footer({ onOpenRecap }) {
  return (
    <footer className="border-t border-outline-variant/30 bg-surface-container-lowest py-12 pb-24 text-on-surface-variant sm:py-16 sm:pb-16">
      <div className="mx-auto grid max-w-container-max grid-cols-1 gap-8 px-4 sm:px-6 md:grid-cols-3">
        <div className="flex flex-col gap-3">
          <p className="font-headline-sm font-bold text-primary">
            Super Ring Baskoro
          </p>
          <p className="font-body-md max-w-xs text-on-surface-variant">
            Pelayanan medis profesional dengan pelayanan sepenuh hati untuk kesembuhan optimal keluarga Anda.
          </p>
        </div>

        <div className="flex flex-col gap-2.5">
          <h4 className="font-label-md mb-1 font-semibold text-primary">
            Informasi &amp; Jadwal
          </h4>
          <a
            href="#services"
            className="font-body-md text-on-surface-variant transition-colors hover:text-secondary"
          >
            Layanan Kami
          </a>
          <a
            href="#methods"
            className="font-body-md text-on-surface-variant transition-colors hover:text-secondary"
          >
            Metode Sunat
          </a>
          <a
            href="#faq"
            className="font-body-md text-on-surface-variant transition-colors hover:text-secondary"
          >
            Pertanyaan Populer (FAQ)
          </a>
          <button
            type="button"
            onClick={onOpenRecap}
            className="font-body-md inline-flex w-fit items-center gap-1.5 text-left font-medium text-primary transition-colors hover:text-secondary"
          >
            <FileSpreadsheet size={15} className="shrink-0" />
            <span>Rekap Jadwal &amp; Spreadsheet (Admin)</span>
          </button>
        </div>

        <div className="flex flex-col gap-2.5">
          <h4 className="font-label-md mb-1 font-semibold text-primary">
            Hubungi Kami
          </h4>
          <p className="font-body-md flex items-start gap-2 text-on-surface-variant">
            <MapPin size={16} className="mt-1 shrink-0 text-primary" />
            <span>Toko Obat Akhtar Farma dan Sunat Modern, Marga Mulya Sakti, Mukomuko, Bengkulu</span>
          </p>
          <p className="font-body-md flex items-center gap-2 text-on-surface-variant">
            <Phone size={16} className="shrink-0 text-primary" />
            <span>(+62) 822-7979-5023</span>
          </p>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-container-max border-t border-surface-high px-4 pt-6 text-center text-sm text-on-surface-variant sm:px-6">
        © 2026 Powered by Sa.
      </div>
    </footer>
  )
}
