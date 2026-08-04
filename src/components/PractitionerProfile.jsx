import { BadgeCheck, Home, ShieldCheck, Sparkles } from 'lucide-react'
import { profile } from '../data/clinicData'
import heroImg from '../assets/hero.png'
import docImg from '../assets/dummyImage.jpg'

export default function PractitionerProfile() {
    return (
        <section id="profile" className="bg-surface-low py-16 sm:py-20 bg-blue-50">
            <div className="mx-auto max-w-container-max px-6">
                <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
                    <div className="space-y-6">
                        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-secondary">Profil Praktisi</p>
                        <h2 className="text-3xl font-semibold text-on-surface sm:text-4xl">{profile.name}</h2>
                        <p className="max-w-3xl text-base leading-8 text-on-surface-variant">{profile.description}</p>
                        <div className="grid gap-4 sm:grid-cols-2">
                            {profile.highlights.map((highlight) => (
                                <div key={highlight} className="rounded-3xl border border-surface-high bg-surface-bright p-5 shadow-sm">
                                    <div className="flex items-center gap-3 text-primary">
                                        <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10">
                                            <BadgeCheck size={20} />
                                        </span>
                                        <p className="font-semibold text-on-surface">{highlight}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="rounded-[32px] border border-surface-high bg-white p-8 shadow-soft">
                        <div className="mb-6 h-full w-fit overflow-hidden rounded-[28px] bg-surface-high">
                            <img src={docImg} alt="Dokter profesional" className="h-full w-full object-cover" />
                        </div>
                        <div className="mb-6 inline-flex items-center gap-3 rounded-full bg-secondary-container/10 px-4 py-2 text-sm font-semibold text-secondary">
                            <Home size={18} />
                            Homecare Kunjungan Rumah
                        </div>
                        <div className="rounded-[28px] bg-primary/5 p-6">
                            <p className="text-sm uppercase tracking-[0.2em] text-secondary">Keamanan Steril</p>
                            <p className="mt-4 text-xl font-semibold text-on-surface">Pembiusan Tanpa Jarum dan Perlindungan Maksimal</p>
                            <p className="mt-4 text-sm leading-7 text-on-surface-variant">
                                Kami menjaga setiap langkah perawatan dengan protokol yang ketat serta dukungan komunikasi yang jelas untuk pasien dan keluarga.
                            </p>
                        </div>
                        <div className="mt-8 grid gap-4 rounded-3xl border border-surface-high bg-surface p-5">
                            <div className="flex items-center gap-3 text-primary">
                                <Sparkles size={20} />
                                <p className="text-sm font-semibold text-on-surface">Garansi Dampingan Sembuh</p>
                            </div>
                            <div className="flex items-center gap-3 text-primary">
                                <ShieldCheck size={20} />
                                <p className="text-sm font-semibold text-on-surface">Protokol Perawatan Ketat</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
