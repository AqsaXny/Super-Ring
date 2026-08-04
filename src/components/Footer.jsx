export default function Footer() {
    return (
        <footer className="bg-surface-container-lowest py-section-gap text-on-surface-variant border-t border-outline-variant/30">
            <div className="mx-auto grid max-w-container-max grid-cols-1 gap-8 px-6 md:grid-cols-3">
                <div className="flex flex-col gap-4">
                    <p className="font-headline-sm text-headline-sm font-bold text-primary text-green-700">Super Ring Baskoro</p>
                    <p className="font-body-md text-body-md text-on-surface-variant max-w-xs">Pelayanan medis profesional dengan sentuhan empati untuk kesembuhan optimal keluarga Anda.</p>
                </div>
                <div className="flex flex-col gap-3">
                    <h4 className="font-label-md text-label-md text-primary font-semibold mb-2">Informasi Penting</h4>
                    <a href="#privacy" className="text-on-surface-variant hover:text-secondary transition-colors font-body-md text-body-md">Kebijakan Privasi</a>
                    <a href="#terms" className="text-on-surface-variant hover:text-secondary transition-colors font-body-md text-body-md">Syarat & Ketentuan</a>
                    <a href="#sitemap" className="text-on-surface-variant hover:text-secondary transition-colors font-body-md text-body-md">Sitemap</a>
                </div>
                <div className="flex flex-col gap-3">
                    <h4 className="font-label-md text-label-md text-primary font-semibold mb-2">Hubungi Kami</h4>
                    <p className="font-body-md text-body-md text-on-surface-variant flex items-center gap-2"><span className="material-symbols-outlined text-sm">Lokasi</span>Jl. Aryo Jipang, Marga Mukti</p>
                    <p className="font-body-md text-body-md text-on-surface-variant flex items-center gap-2"><span className="material-symbols-outlined text-sm">call</span>(+62) 82273900408</p>
                </div>
            </div>
            <div className="mt-10 border-t border-surface-high pt-6 text-center text-sm text-on-surface-variant mb-5">
                © 2026 Powered by Sa.
            </div>
        </footer>
    )
}
