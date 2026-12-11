import { useState } from 'react'
import { MessageCircle } from 'lucide-react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import DualServices from './components/DualServices'
import PractitionerProfile from './components/PractitionerProfile'
import CircumcisionMethods from './components/CircumcisionMethods'
import WoundCareSection from './components/WoundCareSection'
import Certificates from './components/Certificates'
import Testimonials from './components/Testimonials'
import FAQSection from './components/FAQSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'
import WhatsAppConsultModal from './components/WhatsAppConsultModal'
import ScheduleRecapModal from './components/ScheduleRecapModal'

function App() {
  const [consultOpen, setConsultOpen] = useState(false)
  const [consultStep, setConsultStep] = useState('choose')
  const [consultPrefill, setConsultPrefill] = useState(null)
  const [recapOpen, setRecapOpen] = useState(false)

  const openConsult = (initialStep = 'choose', prefill = null) => {
    setConsultStep(initialStep)
    setConsultPrefill(prefill)
    setConsultOpen(true)
  }

  return (
    <div className="min-h-screen overflow-x-clip bg-surface text-on-surface antialiased">
      <Navbar onOpenConsult={() => openConsult('choose')} />
      <main>
        <Hero onOpenConsult={() => openConsult('choose')} />
        <DualServices onOpenConsult={openConsult} />
        <PractitionerProfile />
        <CircumcisionMethods
          onSelectPackage={(metodeSunat, bonusId = 'tanpa-hadiah') =>
            openConsult('sunat-form', { metodeSunat, bonusId })
          }
        />
        <WoundCareSection />
        <Certificates />
        <Testimonials />
        <FAQSection />
        <ContactSection onOpenConsult={openConsult} />
      </main>
      <Footer onOpenRecap={() => setRecapOpen(true)} />

      <button
        type="button"
        onClick={() => openConsult('choose')}
        className="fixed bottom-4 right-4 z-50 inline-flex max-w-[calc(100vw-2rem)] items-center gap-2.5 rounded-full bg-accent px-4 py-3 text-xs font-semibold text-on-cta shadow-soft transition hover:scale-[1.02] hover:bg-accent-container active:scale-[0.98] sm:bottom-6 sm:right-6 sm:px-5 sm:py-3.5 sm:text-sm"
      >
        <MessageCircle size={18} className="shrink-0" />
        <span className="truncate">Hubungi WhatsApp</span>
      </button>

      {consultOpen && (
        <WhatsAppConsultModal
          isOpen={consultOpen}
          onClose={() => setConsultOpen(false)}
          initialStep={consultStep}
          initialPrefill={consultPrefill}
        />
      )}
      {recapOpen && (
        <ScheduleRecapModal
          isOpen={recapOpen}
          onClose={() => setRecapOpen(false)}
        />
      )}
    </div>
  )
}

export default App
