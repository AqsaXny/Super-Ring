import { Bandage, ClipboardList, Droplet, Monitor, ShieldCheck } from 'lucide-react'
import { woundCare } from '../data/clinicData'

export default function WoundCareSection() {
    return (
        <section id="wound-care" className="bg-surface-container-low py-16 sm:py-20 bg-blue-50">
            <div className="mx-auto max-w-container-max px-6">
                <div className="grid gap-10 lg:grid-cols-[0.9fr_0.7fr] lg:items-start">
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-secondary">Perawatan Luka Modern</p>
                        <h2 className="mt-3 text-3xl font-semibold text-on-surface sm:text-4xl">Keseimbangan Kelembapan untuk Penyembuhan Optimal</h2>
                        <p className="mt-5 max-w-2xl text-base leading-8 text-on-surface-variant">
                            {woundCare.summary}
                        </p>
                        <div className="mt-10 grid gap-4">
                            {woundCare.conditions.map((condition) => (
                                <div key={condition} className="flex items-center gap-3 rounded-3xl border border-surface-high bg-surface-bright px-5 py-4">
                                    <Bandage size={20} className="text-primary" />
                                    <span className="font-medium text-on-surface">{condition}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="relative">
                        <div className="absolute inset-0 bg-primary-container/5 rounded-[32px] -rotate-2 scale-[1.02]" />
                        <div className="relative z-10 glass-panel rounded-[32px] p-8 grid grid-cols-1 gap-4">
                            <div className="mb-2">
                                <h3 className="font-headline-sm text-headline-sm text-primary">Alur Protokol Perawatan</h3>
                            </div>

                            <div className="bg-surface-container-lowest p-5 rounded-2xl shadow-sm border border-outline-variant/20 flex flex-col gap-3">
                                <div className="flex items-center justify-between">
                                    <span className="text-3xl font-display-lg text-surface-container-highest font-bold">01</span>
                                    <ClipboardList className="text-primary" size={24} />
                                </div>
                                <h4 className="font-label-md text-label-md text-on-surface font-semibold">Pengkajian (Assessment)</h4>
                                <p className="font-caption text-caption text-on-surface-variant">Evaluasi dimensi luka, tingkat eksudat, dan tanda klinis infeksi.</p>
                            </div>
                            <div className="bg-surface-container-lowest p-5 rounded-2xl shadow-sm border border-outline-variant/20 flex flex-col gap-3">
                                <div className="flex items-center justify-between">
                                    <span className="text-3xl font-display-lg text-surface-container-highest font-bold">02</span>
                                    <Droplet className="text-secondary" size={24} />
                                </div>
                                <h4 className="font-label-md text-label-md text-on-surface font-semibold">Pencucian (Cleansing)</h4>
                                <p className="font-caption text-caption text-on-surface-variant">Irigasi gentle menggunakan cairan khusus tanpa merusak jaringan sehat.</p>
                            </div>
                            <div className="bg-surface-container-lowest p-5 rounded-2xl shadow-sm border border-outline-variant/20 flex flex-col gap-3">
                                <div className="flex items-center justify-between">
                                    <span className="text-3xl font-display-lg text-surface-container-highest font-bold">03</span>
                                    <Bandage className="text-primary" size={24} />
                                </div>
                                <h4 className="font-label-md text-label-md text-on-surface font-semibold">Balutan Modern</h4>
                                <p className="font-caption text-caption text-on-surface-variant">Aplikasi primary & secondary dressing (hydrocolloid, foam, alginate).</p>
                            </div>
                            <div className="bg-surface-container-lowest p-5 rounded-2xl shadow-sm border border-outline-variant/20 flex flex-col gap-3">
                                <div className="flex items-center justify-between">
                                    <span className="text-3xl font-display-lg text-surface-container-highest font-bold">04</span>
                                    <Monitor className="text-secondary" size={24} />
                                </div>
                                <h4 className="font-label-md text-label-md text-on-surface font-semibold">Evaluasi Berkala</h4>
                                <p className="font-caption text-caption text-on-surface-variant">Pemantauan progres epitelisasi jaringan hingga luka menutup sempurna.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
