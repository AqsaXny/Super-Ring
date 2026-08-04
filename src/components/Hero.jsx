import { ArrowRight, ShieldCheck, Star } from 'lucide-react'
import { hero, whatsappBase, whatsappTemplate } from '../data/clinicData'
import docImg from '../assets/dummyImage.jpg'

export default function Hero() {
    return (
        <section id="home" className="relative overflow-hidden bg-surface py-12 sm:py-20 bg-blue-50">
            {/* Background Decor Glow */}
            <div className="absolute -left-20 top-0 h-72 w-72 rounded-full bg-primary/10 blur-3xl pointer-events-none" />
            <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-secondary/10 blur-3xl pointer-events-none" />

            <div className="mx-auto flex max-w-container-max flex-col gap-10 px-6 xl:flex-row xl:items-center xl:gap-16">

                {/* Kolom Kiri: Teks & Informasi */}
                <div className="flex-1 space-y-6">
                    {/* Status Availability Badge */}
                    <div className="inline-flex items-center gap-2.5 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-xs sm:text-sm font-semibold text-primary shadow-sm backdrop-blur-sm bg-blue-100 text-green-700">
                        <Star size={16} className="fill-primary" />
                        Jadwal Tersedia Hari Ini
                    </div>

                    {/* Title & Subtitle */}
                    <div className="space-y-4">
                        <h1 className="text-3xl font-bold tracking-tight text-on-surface sm:text-5xl lg:text-6xl font-display-lg leading-[1.15]">
                            {hero.title}
                        </h1>
                        <p className="max-w-2xl text-base leading-relaxed text-on-surface-variant sm:text-lg font-body-lg">
                            {hero.subtitle}
                        </p>
                    </div>

                    {/* Badges Keunggulan */}
                    <div className="flex flex-wrap gap-2.5 sm:gap-3 pt-2">
                        {hero.badges.map((badge) => (
                            <div
                                key={badge}
                                className="flex items-center gap-2 rounded-2xl border border-surface-high bg-surface-bright/80 px-4 py-2.5 text-xs sm:text-sm font-medium text-on-surface shadow-xs backdrop-blur-sm"
                            >
                                <ShieldCheck size={18} className="text-primary shrink-0" />
                                <span>{badge}</span>
                            </div>
                        ))}
                    </div>

                    {/* Tombol CTA */}
                    <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                        <a
                            href={`${whatsappBase}?text=${whatsappTemplate('Sunat Modern & Perawatan Luka Modern')}`}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center justify-center gap-3 rounded-full bg-primary px-8 py-4 text-base font-semibold text-on-primary shadow-lg shadow-primary/20 transition-all hover:bg-primary-container hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] bg-orange-400"
                        >
                            <span className='text-white'>Hubungi via WhatsApp Now</span>
                            <ArrowRight size={20} color='white' />
                        </a>
                    </div>
                </div>

                {/* Kolom Kanan: Foto Full dengan Floating Badges */}
                <div className="flex-1 w-full max-w-xl mx-auto xl:max-w-none">
                    <div className="relative overflow-hidden rounded-[36px] border border-surface-high/60 bg-surface-bright shadow-2xl transition-all duration-300">

                        {/* Aspect ratio container agar foto tampil proporsional & FULL */}
                        <div className="relative aspect-[4/5] sm:aspect-[3/4] xl:aspect-[4/5] w-full overflow-hidden bg-surface-low">
                            <img
                                src={docImg}
                                alt="Perawat profesional"
                                className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                                onError={(e) => {
                                    e.currentTarget.src = 'https://placehold.co/600x800/00685f/ffffff?text=Praktisi+Medis'
                                }}
                            />

                            {/* Overlay Gradient halus dari bawah ke atas */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10 pointer-events-none" />

                            {/* Badge Atas Kiri */}
                            <div className="absolute left-4 top-4 sm:left-6 sm:top-6 rounded-2xl border border-white/20 bg-white/85 px-4 py-2.5 text-xs sm:text-sm font-semibold text-primary shadow-md backdrop-blur-md">
                                Perawat Homecare Tersertifikasi
                            </div>

                            {/* Badge Bawah Kanan */}
                            <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 rounded-2xl border border-white/20 bg-primary/90 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-lg backdrop-blur-md">
                            Siap Kunjungan Rumah
                            </div>
                        </div>

                    </div>
                </div>

            </div>
        </section>
    )
}