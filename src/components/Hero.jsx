import { useEffect, useRef } from 'react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { useTheme } from '../context/ThemeContext'

const Hero = () => {
  const [ref1, visible1] = useScrollAnimation()
  const [ref2, visible2] = useScrollAnimation()
  const textRef = useRef(null)
  const { isDark } = useTheme()

  useEffect(() => {
    if (visible1 && textRef.current) {
      const text = textRef.current
      text.classList.add('typewriter')
    }
  }, [visible1])

  const scrollToContact = () => {
    const element = document.getElementById('contact')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="pt-20 sm:pt-24 md:pt-28 lg:pt-32 pb-12 sm:pb-16 md:pb-20 lg:pb-24 relative overflow-hidden animated-gradient">
      {/* Static Background Elements - Simplified */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 sm:top-20 left-5 sm:left-10 w-48 h-48 sm:w-72 sm:h-72 bg-purple-accent/10 rounded-full"></div>
        <div className="absolute bottom-10 sm:bottom-20 right-5 sm:right-10 w-64 h-64 sm:w-96 sm:h-96 bg-purple-accent/5 rounded-full"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center relative z-10">
        <div
          ref={ref1}
          className={`slide-in-left ${visible1 ? 'is-visible' : ''}`}
        >
          {/* Premium Badge with Advanced Effects */}
          <div className="inline-flex items-center gap-2 mb-4 sm:mb-6 glass px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm text-purple-accent font-semibold border border-purple-accent/30">
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-purple-accent"></span>
            <span className="whitespace-nowrap">Solusi Tugas Kuliah & Project IT</span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold leading-[1.1] sm:leading-tight mb-4 sm:mb-6">
            <span className="text-white">Tugas kuliah IT bikin pusing?</span>{' '}
            <span className="text-gradient">DjokiCoding</span>{' '}
            <span className="text-white">siap bantu lo selesaiin!</span>
          </h1>

          <p className="text-dark-text-muted mb-4 sm:mb-6 md:mb-8 max-w-xl text-sm sm:text-base md:text-lg leading-relaxed">
            Dari tugas kuliah IT, coding project, sampe bikin aplikasi web & mobile. 
            Kita handle semua dengan cepat, berkualitas, dan sesuai deadline. Lo tinggal submit, kita yang ngerjain!
          </p>

          <div className="mb-4 sm:mb-6">
            <p className="text-purple-accent font-semibold italic text-sm sm:text-base md:text-lg inline-block">
              <span className="inline-block">#</span>
              <span className="text-xs sm:text-sm md:text-base">BiarKamiYangPusingLoTinggalHealing</span>
            </p>
          </div>

          <button
            onClick={scrollToContact}
            className="inline-flex items-center gap-2 sm:gap-3 bg-gradient-to-r from-purple-accent via-purple-600 to-purple-accent text-white font-semibold px-5 sm:px-6 md:px-8 py-2.5 sm:py-3 md:py-4 rounded-full shadow-lg text-xs sm:text-sm md:text-base w-full sm:w-auto justify-center border border-purple-accent/50"
          >
            <span>WhatsApp Sekarang</span>
            <span className="text-lg">→</span>
          </button>

          {/* Premium Stats Quick View with Enhanced Effects */}
          <div className="mt-6 sm:mt-8 md:mt-12 flex flex-wrap gap-3 sm:gap-4 md:gap-6 lg:gap-8 justify-center sm:justify-start">
            {[
              { value: '200+', label: 'Tugas Selesai', gradient: 'from-purple-500 to-pink-500', glow: 'glow-purple' },
              { value: '95%', label: 'Nilai A', gradient: 'from-yellow-500 to-orange-500', glow: 'glow-yellow' },
              { value: '100%', label: 'On Time', gradient: 'from-blue-500 to-cyan-500', glow: 'glow-blue' },
            ].map((stat, idx) => (
              <div
                key={idx}
                className="glass border border-purple-accent/20 rounded-lg sm:rounded-xl px-3 sm:px-4 md:px-6 py-2 sm:py-3 md:py-4 flex-1 sm:flex-none min-w-[100px] sm:min-w-[120px]"
              >
                <div className="text-center">
                  <div className={`text-lg sm:text-xl md:text-2xl lg:text-3xl font-extrabold bg-gradient-to-br ${stat.gradient} bg-clip-text text-transparent mb-0.5`}>
                    {stat.value}
                  </div>
                  <div className="text-[10px] sm:text-xs text-dark-text-muted font-medium">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          ref={ref2}
          className={`flex justify-center lg:justify-end relative slide-in-right ${
            visible2 ? 'is-visible' : ''
          }`}
        >
          <div className="relative">
            {/* Static Glow Effects - Simplified */}
            <div className="absolute inset-0 bg-purple-accent/20 rounded-full scale-110 -z-10"></div>

            <div className="relative">
              {/* Image Container */}
              <div className="relative overflow-hidden rounded-3xl">
                <img
                  src="/img/consult.png"
                  alt="hero person"
                  className="w-full max-w-[240px] sm:max-w-[280px] md:max-w-[320px] lg:max-w-[340px] xl:max-w-[360px] h-auto relative z-10 mx-auto"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator - Hidden on Mobile */}
      <div className="hidden sm:flex absolute bottom-6 md:bottom-8 left-1/2 transform -translate-x-1/2 flex-col items-center gap-2">
        <span className="text-xs md:text-sm text-dark-text-muted">Scroll</span>
        <div className="w-5 h-8 md:w-6 md:h-10 border-2 border-purple-accent/50 rounded-full flex justify-center">
          <div className="w-1 h-2 md:h-3 bg-purple-accent rounded-full mt-2"></div>
        </div>
      </div>
    </section>
  )
}

export default Hero
