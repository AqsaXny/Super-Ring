import { FileSpreadsheet, MapPin, Phone } from 'lucide-react'

function FacebookIcon({ size = 16, className = '' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
    </svg>
  )
}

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
          {/* <button
            type="button"
            onClick={onOpenRecap}
            className="font-body-md inline-flex w-fit items-center gap-1.5 text-left font-medium text-primary transition-colors hover:text-secondary"
          >
            <FileSpreadsheet size={15} className="shrink-0" />
            <span>Rekap Jadwal &amp; Spreadsheet (Admin)</span>
          </button> */}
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
          <a
            href="https://www.facebook.com/randygeulux"
            target="_blank"
            rel="noopener noreferrer"
            className="font-body-md inline-flex w-fit items-center gap-2 text-on-surface-variant transition-colors hover:text-secondary"
          >
            <FacebookIcon size={16} className="shrink-0 text-primary" />
            <span>Randy Baskoro</span>
          </a>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-container-max border-t border-surface-high px-4 pt-6 text-center text-sm text-on-surface-variant sm:px-6">
        © 2026 Powered by Aqs.
      </div>
    </footer>
  )
}