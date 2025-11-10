const Footer = () => {
  return (
    <footer
      id="contact"
      className="relative bg-dark-bg border-t border-dark-border mt-12 overflow-hidden"
    >
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full industrial-pattern"></div>
      </div>

      {/* Subtle Glow Effect */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-96 h-1 bg-gradient-to-r from-transparent via-purple-accent/50 to-transparent blur-sm"></div>

      <div className="container mx-auto px-6 py-8 md:py-10 relative z-10">
        {/* Main Footer Content - Compact Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-8 mb-6">
          {/* Brand Section */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg glass border border-dark-border flex items-center justify-center">
                <img src="/img/iconwhites.png" alt="DjokiCoding" className="w-6 h-6" loading="lazy" />
              </div>
              <div className="text-white font-extrabold text-lg">
                Djoki<span className="text-purple-accent">Coding</span>
              </div>
            </div>
            <p className="text-dark-text-muted text-sm leading-relaxed max-w-md">
              Solusi IT profesional dengan pendekatan yang santai tapi serius. 
              Bikin tugas lo done tanpa ribet!
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-3 text-sm uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2">
              {['Services', 'Projects', 'FAQ', 'Contact'].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-dark-text-muted hover:text-purple-accent text-sm transition-colors duration-200"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold mb-3 text-sm uppercase tracking-wider">Connect</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://instagram.com/djokicoding"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-dark-text-muted hover:text-purple-accent text-sm transition-colors duration-200 group"
                >
                  <i className="fab fa-instagram text-base group-hover:scale-110 transition-transform"></i>
                  <span>Instagram</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:djokicoding@gmail.com"
                  className="flex items-center gap-2 text-dark-text-muted hover:text-purple-accent text-sm transition-colors duration-200 group"
                >
                  <i className="fas fa-envelope text-base group-hover:scale-110 transition-transform"></i>
                  <span>Email</span>
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/6285174424245"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-dark-text-muted hover:text-green-400 text-sm transition-colors duration-200 group"
                >
                  <i className="fab fa-whatsapp text-base group-hover:scale-110 transition-transform"></i>
                  <span>WhatsApp</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar - Compact */}
        <div className="pt-6 border-t border-dark-border text-center">
          <div className="text-dark-text-muted text-xs md:text-sm">
            © 2025 <span className="text-white font-semibold">DjokiCoding</span>. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

