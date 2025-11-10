import { useState, useEffect } from 'react'

const FloatingWhatsApp = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  useEffect(() => {
    // Show button after 2 seconds
    const timer = setTimeout(() => setIsVisible(true), 2000)
    return () => clearTimeout(timer)
  }, [])

  const handleClick = () => {
    window.open('https://wa.me/6285174424245', '_blank', 'noopener,noreferrer')
  }

  return (
    <div
      className={`fixed bottom-6 right-6 z-50 transition-all duration-500 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      {/* Pulse Ring Animation */}
      <div className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-20"></div>
      <div className="absolute inset-0 rounded-full bg-green-500 animate-pulse opacity-30" style={{ animationDelay: '0.5s' }}></div>

      {/* Tooltip */}
      <div
        className={`absolute bottom-full right-0 mb-4 mr-2 glass px-4 py-2 rounded-lg text-sm text-white whitespace-nowrap transition-all duration-300 ${
          isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'
        }`}
      >
        Chat dengan kami!
        <div className="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-purple-accent/50"></div>
      </div>

      <button
        onClick={handleClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 hover:from-green-400 hover:to-green-500 text-white rounded-full shadow-2xl flex items-center justify-center transition-all hover:scale-110 glow-purple float ripple group overflow-hidden"
        aria-label="Contact via WhatsApp"
      >
        {/* Shimmer Effect */}
        <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100"></div>

        {/* Icon */}
        <i className="fab fa-whatsapp text-2xl relative z-10 group-hover:scale-110 transition-transform duration-300"></i>

        {/* Notification Badge */}
        <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-xs font-bold animate-bounce">
          1
        </span>
      </button>
    </div>
  )
}

export default FloatingWhatsApp

