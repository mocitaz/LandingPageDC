import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { useState, useEffect } from 'react'

const Achievements = () => {
  const [ref, visible] = useScrollAnimation()
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (visible) setIsVisible(true)
  }, [visible])

  const achievements = [
    {
      icon: <i className="fas fa-trophy"></i>,
      title: 'Top Rated',
      description: 'Rated 5 Stars oleh 95%+ klien',
      value: '95%+',
      gradient: 'from-yellow-500 via-orange-500 to-red-500',
      delay: 0,
    },
    {
      icon: <i className="fas fa-bolt"></i>,
      title: 'Fast Delivery',
      description: 'Proyek selesai 2x lebih cepat',
      value: '2x',
      gradient: 'from-purple-500 via-pink-500 to-red-500',
      delay: 100,
    },
    {
      icon: <i className="fas fa-gem"></i>,
      title: 'Premium Quality',
      description: 'Code quality score 98%+',
      value: '98%',
      gradient: 'from-blue-500 via-cyan-500 to-teal-500',
      delay: 200,
    },
    {
      icon: <i className="fas fa-rocket"></i>,
      title: 'Projects Done',
      description: 'Lebih dari 45+ proyek sukses',
      value: '45+',
      gradient: 'from-green-500 via-emerald-500 to-teal-500',
      delay: 300,
    },
  ]

  return (
    <section className="py-12 md:py-20 bg-dark-surface relative overflow-hidden">
      {/* Static Background Effects - Simplified */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-purple-accent/3 rounded-full"></div>
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-pink-500/3 rounded-full"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div
          ref={ref}
          className={`text-center mb-12 md:mb-16 scale-up ${visible ? 'is-visible' : ''}`}
        >
          <div className="inline-flex items-center gap-2 mb-4 glass px-4 py-2 rounded-full text-sm text-purple-accent border border-purple-accent/30">
            <span className="text-lg"><i className="fas fa-star"></i></span>
            <span className="font-semibold">Achievements</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mt-4 text-white leading-tight">
            Pencapaian{' '}
            <span className="text-gradient">Luar Biasa</span>
          </h2>
          <p className="text-dark-text-muted mt-4 max-w-2xl mx-auto text-base md:text-lg px-4">
            Bukti nyata kualitas dan dedikasi kami dalam setiap proyek
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {achievements.map((achievement, idx) => (
            <div
              key={idx}
              className={`group relative fade-in ${isVisible ? 'is-visible' : ''}`}
              style={{ transitionDelay: `${achievement.delay}ms` }}
            >
              {/* Premium Card with Advanced Effects */}
              <div className="relative glass border border-purple-accent/20 rounded-2xl md:rounded-3xl p-5 md:p-6 lg:p-8 shadow-lg h-full flex flex-col overflow-hidden">

                {/* Animated Icon Container */}
                <div className="relative mb-6 flex justify-center">
                  <div className="relative">
                    {/* Icon Container */}
                    <div className="relative w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 rounded-xl md:rounded-2xl glass border-2 border-purple-accent/30 flex items-center justify-center text-3xl md:text-4xl lg:text-5xl">
                      {achievement.icon}
                    </div>

                  </div>
                </div>

                {/* Value Display with Animated Counter */}
                <div className="text-center mb-4">
                  <div
                    className={`text-3xl md:text-4xl lg:text-5xl font-extrabold bg-gradient-to-br ${achievement.gradient} bg-clip-text text-transparent mb-2`}
                  >
                    {achievement.value}
                  </div>
                  <h3 className="font-bold text-lg md:text-xl text-white mb-2">
                    {achievement.title}
                  </h3>
                  <p className="text-dark-text-muted text-xs md:text-sm leading-relaxed">
                    {achievement.description}
                  </p>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <div className="inline-flex items-center gap-2 glass px-6 py-3 rounded-full border border-purple-accent/30">
            <span className="text-purple-accent"><i className="fas fa-briefcase"></i></span>
            <span className="text-dark-text-muted text-sm">
              Ingin jadi bagian dari pencapaian kami?{' '}
              <a href="#contact" className="text-purple-accent hover:underline font-semibold">
                Mulai Proyek Anda Sekarang
              </a>
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Achievements

