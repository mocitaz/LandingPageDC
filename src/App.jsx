import { ThemeProvider } from './context/ThemeContext'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Stats from './components/Stats'
import Services from './components/Services'
import WhyChooseUs from './components/WhyChooseUs'
import TechStack from './components/TechStack'
import Workflow from './components/Workflow'
import AssignmentTypes from './components/AssignmentTypes'
import ProjectInnovation from './components/ProjectInnovation'
import Commitment from './components/Commitment'
import Projects from './components/Projects'
import Testimonials from './components/Testimonials'
import Achievements from './components/Achievements'
import TipsTricks from './components/TipsTricks'
import Guarantee from './components/Guarantee'
import ContactForm from './components/ContactForm'
import FAQ from './components/FAQ'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'

import { useTheme } from './context/ThemeContext'

function AppContent() {
  const { isDark } = useTheme()

  return (
    <div
      className={`min-h-screen transition-colors duration-300 relative ${
        isDark
          ? 'bg-dark-bg text-dark-text'
          : 'bg-light-bg text-light-text'
      }`}
    >
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <Stats />
        <Services />
        <WhyChooseUs />
        <TechStack />
        <Workflow />
        <Achievements />
        <AssignmentTypes />
        <ProjectInnovation />
        <Commitment />
        <Projects />
        <Testimonials />
        <TipsTricks />
        <Guarantee />
        <ContactForm />
        <FAQ />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  )
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  )
}

export default App

