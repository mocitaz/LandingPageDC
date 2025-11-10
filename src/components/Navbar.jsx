import { useState, useEffect } from 'react'
import { useTheme } from '../context/ThemeContext'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { isDark, toggleTheme } = useTheme()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setIsOpen(false)
    }
  }

  const navBg = isDark
    ? scrolled
      ? 'bg-dark-surface/95 border-b border-dark-border shadow-lg'
      : 'bg-dark-surface/80 border-b border-dark-border/50'
    : scrolled
    ? 'bg-white/95 border-b border-gray-200 shadow-lg'
    : 'bg-white/80 border-b border-gray-200/50'

  const btnClasses = isDark
    ? 'bg-dark-card border border-dark-border hover:border-purple-accent'
    : 'bg-gray-100 border border-gray-300 hover:border-purple-accent'

  const textClasses = isDark
    ? 'text-dark-text-muted hover:text-purple-accent'
    : 'text-gray-700 hover:text-purple-accent'

  const mobileMenuBg = isDark
    ? 'bg-dark-surface/95 border-t border-dark-border'
    : 'bg-white/95 border-t border-gray-200'

  return (
    <header
      className={`fixed top-0 left-0 right-0 w-full z-50 transition-all duration-300 ${navBg}`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="flex items-center justify-between h-14 md:h-16 lg:h-18">
          {/* Logo Section */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            className="group flex items-center gap-2 md:gap-3 transition-all duration-300"
          >
            {/* Logo Icon */}
            <div className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-lg glass border border-purple-accent/30 flex items-center justify-center">
              <img 
                src="/img/iconwhites.png" 
                alt="DjokiCoding" 
                className="w-6 h-6 md:w-7 md:h-7" 
                loading="eager"
              />
            </div>
            
            {/* Logo Text */}
            <div className="relative">
              <span className={`font-extrabold text-lg sm:text-xl md:text-2xl tracking-tight transition-colors duration-300 ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}>
                Djoki<span className="text-gradient-animated">Coding</span>
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {[
              { id: 'services', label: 'Services' },
              { id: 'projects-innovation', label: 'Projects' },
              { id: 'commitment', label: 'Komitmen' },
              { id: 'faq', label: 'FAQ' },
              { id: 'contact', label: 'Contact' },
            ].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault()
                  scrollToSection(item.id)
                }}
                className="relative px-3 py-2 text-sm font-medium transition-all duration-300 group"
              >
                <span className={`relative z-10 ${textClasses} transition-colors duration-200`}>
                  {item.label}
                </span>
              </a>
            ))}
            
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className={`ml-2 p-2 rounded-lg border ${btnClasses}`}
              aria-label="Toggle theme"
            >
              {isDark ? (
                <i className="fas fa-sun text-yellow-400 text-sm"></i>
              ) : (
                <i className="fas fa-moon text-purple-accent text-sm"></i>
              )}
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-lg border transition-all duration-300 ${btnClasses}`}
              aria-label="Toggle theme"
            >
              {isDark ? (
                <i className="fas fa-sun text-yellow-400 text-sm"></i>
              ) : (
                <i className="fas fa-moon text-purple-accent text-sm"></i>
              )}
            </button>
            
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-lg border transition-all duration-300 ${btnClasses}`}
              aria-label="Toggle menu"
              aria-expanded={isOpen}
            >
              <div className="flex flex-col gap-1.5 w-5 h-5 relative">
                <span
                  className={`absolute top-0 left-0 w-5 h-0.5 transition-all duration-300 rounded-full ${
                    isDark ? 'bg-white' : 'bg-gray-900'
                  } ${isOpen ? 'rotate-45 top-2' : ''}`}
                ></span>
                <span
                  className={`absolute top-2 left-0 w-5 h-0.5 transition-all duration-300 rounded-full ${
                    isDark ? 'bg-white' : 'bg-gray-900'
                  } ${isOpen ? 'opacity-0' : ''}`}
                ></span>
                <span
                  className={`absolute top-4 left-0 w-5 h-0.5 transition-all duration-300 rounded-full ${
                    isDark ? 'bg-white' : 'bg-gray-900'
                  } ${isOpen ? '-rotate-45 top-2' : ''}`}
                ></span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      <nav
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        } ${mobileMenuBg} border-t ${isDark ? 'border-dark-border' : 'border-gray-200'}`}
      >
        <div className="container mx-auto px-4 sm:px-6 py-4 space-y-1">
          {[
            { id: 'services', label: 'Services' },
            { id: 'projects-innovation', label: 'Projects' },
            { id: 'commitment', label: 'Komitmen' },
            { id: 'faq', label: 'FAQ' },
            { id: 'contact', label: 'Contact' },
          ].map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault()
                scrollToSection(item.id)
              }}
              className={`block px-4 py-3 rounded-lg text-sm font-medium ${textClasses}`}
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  )
}

export default Navbar
