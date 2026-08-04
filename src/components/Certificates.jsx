import { useState } from 'react'
import { certificates } from '../data/clinicData'

export default function Certificates() {
    const [active, setActive] = useState(null)

    return (
        <section id="certificates" className="py-16 sm:py-20">
            <div className="mx-auto max-w-container-max px-6">
                <div className="mb-10 text-center">
                    <p className="text-sm font-semibold uppercase tracking-[0.25em] text-secondary">Sertifikat</p>
                    <h2 className="mt-3 text-3xl font-semibold text-on-surface sm:text-4xl">Kredensial Medis Kami</h2>
                </div>

                {/* Grid Card Sertifikat */}
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {certificates.map((certificate, index) => (
                        <button
                            key={certificate.title}
                            type="button"
                            className="group flex w-full flex-col overflow-hidden rounded-[32px] border border-surface-high bg-surface-bright p-6 text-left shadow-soft transition hover:border-primary hover:shadow-md"
                            onClick={() => setActive(index)}
                        >
                            {/* Container Gambar Sertifikat di Card */}
                            <div className="mb-5 aspect-[4/3] w-full overflow-hidden rounded-2xl bg-surface-low">
                                <img
                                    src={certificate.image}
                                    alt={certificate.title}
                                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                    onError={(e) => {
                                        // Fallback jika gambar gagal dimuat
                                        e.currentTarget.src = 'https://placehold.co/600x450/e2e8f0/475569?text=Sertifikat+Medis'
                                    }}
                                />
                            </div>

                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary">Sertifikat</p>
                            <h3 className="mt-2 text-xl font-semibold text-on-surface">{certificate.title}</h3>
                            <p className="mt-1 text-sm text-on-surface-variant">{certificate.subtitle}</p>
                        </button>
                    ))}
                </div>

                {/* Modal Detail Sertifikat saat diklik */}
                {active !== null && (
                    <div
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
                        onClick={() => setActive(null)} // Tutup jika mengklik area luar modal
                    >
                        <div
                            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[32px] bg-surface-bright p-6 sm:p-8 shadow-2xl"
                            onClick={(e) => e.stopPropagation()} // Mencegah modal tertutup saat diklik bagian dalam
                        >
                            <div className="flex items-center justify-between">
                                <div>
                                    <h3 className="text-xl font-semibold text-on-surface sm:text-2xl">{certificates[active].title}</h3>
                                    <p className="mt-1 text-sm text-on-surface-variant">{certificates[active].subtitle}</p>
                                </div>
                                <button
                                    type="button"
                                    className="inline-flex items-center gap-2 rounded-full border border-outline bg-surface px-4 py-2 text-sm font-semibold text-on-surface transition hover:bg-surface-low"
                                    onClick={() => setActive(null)}
                                >
                                    Tutup
                                </button>
                            </div>

                            {/* Tampilan Gambar Sertifikat Ukuran Besar di Modal */}
                            <div className="mt-6 overflow-hidden rounded-[24px] border border-surface-high bg-surface-low">
                                <img
                                    src={certificates[active].image}
                                    alt={certificates[active].title}
                                    className="h-auto max-h-[50vh] w-full object-contain mx-auto"
                                    onError={(e) => {
                                        e.currentTarget.src = 'https://placehold.co/800x600/e2e8f0/475569?text=Sertifikat+Medis'
                                    }}
                                />
                            </div>

                            <p className="mt-6 text-center text-xs text-on-surface-variant">
                                * Dokumen asli dan kredensial terverifikasi dapat ditunjukkan pada saat konsultasi/tindakan langsung.
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </section>
    )
}