import { useEffect, useState } from 'react'
import { Menu, Smartphone, X } from 'lucide-react'
import { navLinks } from '../data/clinicData'

export default function Navbar({ onOpenConsult }) {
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
    <header className="sticky top-0 z-50 border-b border-outline/20 bg-surface/95 shadow-sm backdrop-blur-xl">
      <div className="mx-auto flex max-w-container-max items-center justify-between gap-3 px-4 py-3.5 sm:gap-6 sm:px-6 sm:py-4">
        <a
          href="#home"
          className="truncate text-lg font-bold tracking-[-0.03em] text-primary sm:text-xl shrink-0"
          onClick={() => handleNavClick('#home')}
        >
          Super Ring Baskoro
        </a>

        <nav className="hidden items-center gap-3 lg:flex xl:gap-5">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.slice(1)
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleNavClick(link.href)}
                className={`relative whitespace-nowrap px-2.5 py-2 text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? 'font-semibold text-primary'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                {link.label}
                <span
                  className={`absolute inset-x-0 -bottom-1.5 mx-auto h-0.5 w-8 rounded-full bg-primary transition-all duration-300 ${
                    isActive ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
                  }`}
                />
              </a>
            )
          })}
        </nav>

        <div className="hidden shrink-0 items-center gap-3 lg:flex">
          <button
            type="button"
            onClick={onOpenConsult}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-on-primary shadow-soft transition hover:bg-primary-container"
          >
            <Smartphone size={16} className="shrink-0" />
            <span>Konsultasi WhatsApp</span>
          </button>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-outline/40 bg-white text-primary transition hover:border-primary lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="max-h-[calc(100dvh-73px)] overflow-y-auto border-t border-outline/20 bg-surface p-4 sm:p-6 lg:hidden">
          <div className="flex flex-col gap-2.5">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.slice(1)
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`flex items-center justify-between rounded-2xl px-4 py-3 text-base font-medium transition ${
                    isActive
                      ? 'border-l-4 border-primary bg-primary/10 font-semibold text-primary'
                      : 'text-on-surface-variant hover:bg-surface-low hover:text-primary'
                  }`}
                  onClick={() => handleNavClick(link.href)}
                >
                  <span>{link.label}</span>
                  {isActive && <span className="h-2 w-2 rounded-full bg-primary" />}
                </a>
              )
            })}
            <button
              type="button"
              onClick={() => {
                setOpen(false)
                onOpenConsult()
              }}
              className="mt-2 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-on-primary shadow-soft transition hover:bg-primary-container"
            >
              <Smartphone size={16} />
              <span>Konsultasi / Hubungi WhatsApp</span>
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
