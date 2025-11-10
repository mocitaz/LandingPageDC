import { useState } from 'react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { useTheme } from '../context/ThemeContext'

const Services = () => {
  const [ref, visible] = useScrollAnimation()
  const { isDark } = useTheme()
  const [hoveredIndex, setHoveredIndex] = useState(null)

  const services = [
    {
      title: 'Tugas Kuliah IT',
      description: 'Semua tugas kuliah IT dari coding sampai laporan, kami handle dengan profesional.',
      items: [
        'Pemrograman (Java, Python, C++)',
        'Struktur Data & Algoritma',
        'Database & SQL',
        'Web Development (Frontend/Backend)',
        'Mobile App Development',
        'Laporan & Dokumentasi',
      ],
      icon: <i className="fas fa-book"></i>,
    },
    {
      title: 'Project IT',
      description: 'Project besar seperti aplikasi web, mobile, dan sistem kompleks siap dikerjakan.',
      items: [
        'Website & Web App',
        'Mobile App (Android/iOS)',
        'Sistem Informasi',
        'API & Backend Development',
        'Data Science Project',
        'Machine Learning Project',
      ],
      icon: <i className="fas fa-laptop-code"></i>,
    },
    {
      title: 'Mata Kuliah IT',
      description: 'Bantuan untuk semua mata kuliah IT dengan penjelasan lengkap dan code berkualitas.',
      items: [
        'Pemrograman Dasar & Lanjutan',
        'Algoritma & Struktur Data',
        'Basis Data',
        'Rekayasa Perangkat Lunak',
        'Jaringan Komputer',
        'Sistem Operasi',
      ],
      icon: <i className="fas fa-graduation-cap"></i>,
    },
  ]

  return (
    <section
      id="services"
      className="py-12 md:py-20 relative overflow-hidden"
    >
      {/* Background Effects - Simplified */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-accent/5 rounded-full"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-accent/5 rounded-full"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div
          ref={ref}
          className={`text-center mb-12 scale-up ${visible ? 'is-visible' : ''}`}
        >
          <div className="text-sm inline-block px-4 py-2 rounded-full glass text-purple-accent border border-purple-accent/30 mb-4">
            Layanan Kami
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mt-4 text-white">
            Tugas & Project{' '}
            <span className="text-gradient">IT Anda</span>
          </h2>
          <p className="text-dark-text-muted mt-4 max-w-2xl mx-auto text-base md:text-lg px-4">
            Solusi lengkap untuk tugas kuliah IT dan project development dengan kualitas terjamin
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 lg:gap-8">
          {services.map((service, idx) => (
            <ServiceCard
              key={idx}
              service={service}
              index={idx}
              isVisible={visible}
              isHovered={hoveredIndex === idx}
              onHover={() => setHoveredIndex(idx)}
              onLeave={() => setHoveredIndex(null)}
            />
          ))}
        </div>

        {/* Premium CTA Section */}
        <div className="mt-12 text-center">
          <div className="inline-flex flex-col md:flex-row items-center gap-4 glass px-6 py-4 rounded-2xl border border-purple-accent/30">
            <span className="text-purple-accent text-lg"><i className="fas fa-lightbulb"></i></span>
            <p className="text-dark-text-muted text-sm md:text-base">
              Butuh bantuan tugas atau project?{' '}
              <a
                href="#contact"
                className="text-purple-accent hover:text-purple-accent-dark font-semibold underline underline-offset-4 hover:underline-offset-2 transition-all"
              >
                Konsultasi Gratis Sekarang
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

const ServiceCard = ({
  service,
  index,
  isVisible,
  isHovered,
  onHover,
  onLeave,
}) => {
  const [ref] = useScrollAnimation({ threshold: 0.1 })

  return (
    <div
      ref={ref}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      className={`group relative bg-dark-card border border-dark-border rounded-xl md:rounded-2xl p-5 md:p-6 lg:p-8 shadow-xl overflow-hidden fade-in ${
        isVisible ? 'is-visible' : ''
      }`}
      style={{
        transitionDelay: `${index * 150}ms`,
      }}
    >

      <div className="relative z-10">
        {/* Icon */}
        <div className="mb-4 md:mb-6 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
          <div className="w-14 h-14 md:w-16 md:h-16 rounded-lg md:rounded-xl glass border border-purple-accent/30 flex items-center justify-center text-2xl md:text-3xl flex-shrink-0">
            {service.icon}
          </div>
          <h3 className="font-extrabold text-xl md:text-2xl text-white">
            {service.title}
          </h3>
        </div>

        <p className="text-dark-text-muted mb-4 md:mb-6 text-sm md:text-base leading-relaxed">
          {service.description}
        </p>

        <ul className="space-y-2 md:space-y-3">
          {service.items.map((item, idx) => (
            <li
              key={idx}
              className="flex items-center gap-2 md:gap-3 text-dark-text text-sm md:text-base"
              style={{ transitionDelay: `${idx * 50}ms` }}
            >
              <span className="text-purple-accent font-bold text-base md:text-lg flex-shrink-0">
                ✓
              </span>
              <span>
                {item}
              </span>
            </li>
          ))}
        </ul>

      </div>
    </div>
  )
}

export default Services
