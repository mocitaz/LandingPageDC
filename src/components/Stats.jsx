import { useState, useEffect } from 'react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const Stats = () => {
  const [ref, visible] = useScrollAnimation()
  const [counted, setCounted] = useState(false)

  const stats = [
    {
      icon: '/img/ic_project.png',
      value: 45,
      suffix: '+',
      label: 'Proyek Selesai',
      color: 'from-purple-accent to-purple-700',
    },
    {
      icon: '/img/ic_customer.png',
      value: 95,
      suffix: '%',
      label: 'Kepuasan Pelanggan',
      color: 'from-pink-500 to-rose-500',
    },
    {
      icon: '/img/ic_experience.png',
      value: 2,
      suffix: '+ Years',
      label: 'Pengalaman di Industri',
      color: 'from-blue-500 to-cyan-500',
    },
  ]

  useEffect(() => {
    if (visible && !counted) {
      setCounted(true)
    }
  }, [visible, counted])

  const Counter = ({ value, suffix, max }) => {
    const [count, setCount] = useState(0)

    useEffect(() => {
      if (visible && counted) {
        const duration = 2000
        const steps = 60
        const increment = max / steps
        const stepDuration = duration / steps

        let current = 0
        const timer = setInterval(() => {
          current += increment
          if (current >= max) {
            setCount(max)
            clearInterval(timer)
          } else {
            setCount(Math.floor(current))
          }
        }, stepDuration)

        return () => clearInterval(timer)
      }
    }, [visible, counted, max])

    return (
      <span className="text-gradient">
        {count}
        {suffix}
      </span>
    )
  }

  return (
    <section className="py-8 md:py-12 relative overflow-hidden">
      {/* Background Glow Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-purple-accent/5 rounded-full"></div>
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-pink-500/5 rounded-full"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div
          ref={ref}
          className={`grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 glass rounded-2xl md:rounded-3xl p-5 md:p-8 lg:p-10 shadow-2xl border border-purple-accent/20 scale-up ${
            visible ? 'is-visible' : ''
          }`}
        >
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className={`relative flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6 p-4 md:p-6 rounded-xl md:rounded-2xl ${
                idx > 0 ? 'md:border-l md:border-purple-accent/20 md:pl-6 lg:pl-8' : ''
              }`}
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              <div className="relative flex-shrink-0">
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-lg md:rounded-xl glass border border-purple-accent/30 shadow-lg flex items-center justify-center">
                  <img
                    src={stat.icon}
                    alt={stat.label}
                    className="w-10 h-10 md:w-12 md:h-12"
                    loading="lazy"
                  />
                </div>
              </div>

              <div className="flex-1 text-center sm:text-left">
                <div className="text-2xl md:text-4xl lg:text-5xl font-extrabold text-white mb-2">
                  <Counter value={stat.value} suffix={stat.suffix} max={stat.value} />
                </div>
                <div className="text-dark-text-muted text-sm md:text-base font-medium">{stat.label}</div>
              </div>

              {/* Decorative Element */}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Stats

