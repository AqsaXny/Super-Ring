import Navbar from './components/Navbar'
import Hero from './components/Hero'
import DualServices from './components/DualServices'
import PractitionerProfile from './components/PractitionerProfile'
import CircumcisionMethods from './components/CircumcisionMethods'
import WoundCareSection from './components/WoundCareSection'
import Certificates from './components/Certificates'
import Gallery from './components/Gallery'
import Testimonials from './components/Testimonials'
import FAQSection from './components/FAQSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-surface text-on-surface antialiased">
      <Navbar />
      <main>
        <Hero />
        <DualServices />
        <PractitionerProfile />
        <CircumcisionMethods />
        <WoundCareSection />
        <Certificates />
        <Gallery />
        <Testimonials />
        <FAQSection />
        <ContactSection />
      </main>
      <Footer />
      <a
        href="https://wa.me/6281234567890?text=Halo%20Klinik%20Utama%2C%20saya%20ingin%20konsultasi%20layanan%20medis%20Anda"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-3 rounded-full bg-accent px-5 py-4 text-sm font-semibold text-on-cta shadow-soft transition hover:bg-accent-container"
      >
        Hubungi WhatsApp
      </a>
    </div>
  )
}

export default App
