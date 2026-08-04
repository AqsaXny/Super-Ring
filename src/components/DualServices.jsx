import { ArrowRight, CheckCircle2, HeartPulse, Shield, Sparkles } from 'lucide-react'
import { services } from '../data/clinicData'

const serviceIcons = [CheckCircle2, HeartPulse]

export default function DualServices() {
    return (
        <section id="services" className="py-16 sm:py-20">
            <div className="mx-auto max-w-container-max px-6">
                <div className="mb-10 text-center">
                    <p className="text-sm font-semibold uppercase tracking-[0.25em] text-secondary">Layanan Unggulan Kami</p>
                    <h2 className="mt-3 text-3xl font-bold text-on-surface sm:text-4xl">Kami menyediakan dua layanan utama</h2>
                </div>
                <div className="grid gap-6 lg:grid-cols-2">
                    {services.map((item, index) => {
                        const Icon = serviceIcons[index] || Sparkles
                        return (
                            <article key={item.title} className="rounded-2xl border border-outline-variant/30 bg-surface-container-lowest p-8 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col h-full">
                                <div className="flex items-start gap-4 mb-6">
                                    <div className="w-16 h-16 rounded-2xl bg-surface-container flex items-center justify-center text-secondary shadow-sm bg-blue-100">
                                        <Icon size={28} color='green' />
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-semibold text-primary">{item.title}</h3>
                                        <p className="mt-2 text-sm text-on-surface-variant">{item.title === 'Sunat Modern' ? 'Metode sunat terkini yang dirancang untuk meminimalisir trauma dan mempercepat penyembuhan.' : 'Pendekatan komprehensif perawatan luka modern untuk kelembapan optimal dan penyembuhan lebih cepat.'}</p>
                                    </div>
                                </div>

                                <div className="flex flex-wrap gap-3 mb-6">
                                    {item.tags.map((tag) => (
                                        <span key={tag} className="rounded-full bg-primary-container/10 px-3 py-1.5 text-xs font-semibold text-primary">
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <div className="mb-8 space-y-3">
                                    {item.highlights.map((highlight) => (
                                        <div key={highlight} className="flex items-center gap-3 rounded-2xl border border-surface-high bg-white px-4 py-3 text-sm text-on-surface shadow-sm">
                                            <Shield size={18} className="text-primary" />
                                            {highlight}
                                        </div>
                                    ))}
                                </div>

                                <a className="mt-auto inline-flex items-center justify-center gap-2 border border-secondary text-secondary px-6 py-3 rounded-full font-semibold hover:bg-secondary hover:text-green-700 transition-colors" href="#contact">
                                    {item.title === 'Sunat Modern' ? 'Pelajari Metode Ini' : 'Konsultasi Luka'}
                                    <ArrowRight size={16} />
                                </a>
                            </article>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
