import { useEffect, useState } from 'react'
import { Menu, X, Smartphone } from 'lucide-react'
import { navLinks, whatsappBase, whatsappTemplate } from '../data/clinicData'

const phoneMessage = whatsappTemplate('Sunat Modern atau Perawatan Luka Modern')

export default function Navbar() {
    const [open, setOpen] = useState(false)
    const [activeSection, setActiveSection] = useState('home')

    useEffect(() => {
        const sectionIds = navLinks.map((link) => link.href.slice(1))
        const handleScroll = () => {
            const scrollPosition = window.scrollY + 140
            let current = 'home'

            sectionIds.forEach((id) => {
                const section = document.getElementById(id)
                if (section) {
                    const offsetTop = section.offsetTop
                    const offsetBottom = offsetTop + section.offsetHeight
                    if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
                        current = id
                    }
                }
            })

            setActiveSection(current)
        }

        handleScroll()
        window.addEventListener('scroll', handleScroll, { passive: true })
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])
    const handleNavClick = (href) => {
        const targetId = href.slice(1)
        setActiveSection(targetId)
        setOpen(false)
    }

    return (
        <header className="sticky top-0 z-50 bg-surface/90 backdrop-blur-xl border-b border-outline/20 shadow-sm">
            <div className="mx-auto flex max-w-container-max items-center justify-between gap-6 px-6 py-4 text-green-800">
                <a 
                    href="#home" 
                    className="text-xl font-bold tracking-[-0.04em] text-primary font-display-lg-mobile"
                    onClick={() => handleNavClick('#home')}
                >
                    Super Ring Baskoro
                </a>

                <nav className="hidden items-center gap-6 md:flex">
                    {navLinks.map((link) => {
                        const isActive = activeSection === link.href.slice(1)
                        return (
                            <a
                                key={link.href}
                                href={link.href}
                                onClick={() => handleNavClick(link.href)}
                                className={`relative py-2 px-3 text-sm font-medium transition-colors duration-200 ${
                                    isActive
                                        ? 'text-primary font-semibold'
                                        : 'text-on-surface-variant hover:text-primary'
                                }`}
                            >
                                {link.label}
                                <span
                                    className={`absolute inset-x-0 -bottom-2 mx-auto h-0.5 w-8 rounded-full bg-primary transition-all duration-300 ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}
                                />
                            </a>
                        )
                    })}
                </nav>

                <div className="hidden items-center gap-3 md:flex">
                    <a
                        href={`${whatsappBase}?text=${phoneMessage}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-soft transition hover:bg-primary-container bg-green-600"
                    >
                        <Smartphone size={16} />
                        Konsultasi WhatsApp
                    </a>
                </div>

                <button
                    type="button"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-outline bg-surface text-primary transition hover:border-primary md:hidden"
                    onClick={() => setOpen(!open)}
                    aria-label="Toggle navigation menu"
                >
                    {open ? <X size={22} /> : <Menu size={22} />}
                </button>
            </div>

            {open && (
                <div className="border-t border-outline/20 bg-surface p-6 md:hidden">
                    <div className="flex flex-col gap-4">
                        {navLinks.map((link) => {
                            const isActive = activeSection === link.href.slice(1)
                            return (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    className={`flex items-center justify-between rounded-2xl px-4 py-3 text-base font-medium transition ${
                                        isActive
                                            ? 'bg-primary/10 text-primary font-semibold border-l-4 border-primary'
                                            : 'text-on-surface-variant hover:bg-surface-low hover:text-primary'
                                    }`}
                                    onClick={() => handleNavClick(link.href)}
                                >
                                    <span>{link.label}</span>
                                    {isActive && <span className="h-2 w-2 rounded-full bg-primary" />}
                                </a>
                            )
                        })}
                        <a
                            href={`${whatsappBase}?text=${phoneMessage}`}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-3 text-sm font-semibold text-on-primary shadow-soft"
                        >
                            Konsultasi WhatsApp
                        </a>
                    </div>
                </div>
            )}
        </header>
    )
}
