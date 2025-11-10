import { useScrollAnimation } from '../hooks/useScrollAnimation'

const WhyChooseUs = () => {
  const [ref, visible] = useScrollAnimation()

  const reasons = [
    {
      icon: <i className="fas fa-bolt"></i>,
      title: 'Cepat & Tepat Waktu',
      description: 'Tugas dan project selesai sesuai deadline, ga pernah telat!',
      gradient: 'from-yellow-500 to-orange-500',
    },
    {
      icon: <i className="fas fa-bullseye"></i>,
      title: 'Sesuai Requirements',
      description: 'Semua tugas dibuat sesuai ketentuan dosen dan kebutuhan project',
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      icon: <i className="fas fa-gem"></i>,
      title: 'Kualitas Terjamin',
      description: 'Code bersih, dokumentasi lengkap, dan nilai A guaranteed!',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      icon: <i className="fas fa-book"></i>,
      title: 'Semua Mata Kuliah',
      description: 'Dari pemrograman dasar sampai project kompleks, semua bisa!',
      gradient: 'from-green-500 to-emerald-500',
    },
    {
      icon: <i className="fas fa-sync-alt"></i>,
      title: 'Revisi Gratis',
      description: 'Ada yang kurang? Revisi sampai puas, ga perlu bayar lagi!',
      gradient: 'from-red-500 to-pink-500',
    },
    {
      icon: <i className="fas fa-dollar-sign"></i>,
      title: 'Harga Mahasiswa',
      description: 'Kualitas premium dengan harga yang ramah dompet mahasiswa',
      gradient: 'from-indigo-500 to-purple-500',
    },
  ]

  return (
    <section className="py-12 md:py-20 bg-dark-bg relative overflow-hidden animated-gradient">
      {/* Premium Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-purple-accent/3 rounded-full"></div>
        <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-blue-500/3 rounded-full"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div
          ref={ref}
          className={`text-center mb-12 scale-up ${visible ? 'is-visible' : ''}`}
        >
          <div className="inline-flex items-center gap-2 mb-4 glass px-4 py-2 rounded-full text-sm text-purple-accent border border-purple-accent/30">
            <span className="text-lg"><i className="fas fa-star"></i></span>
            <span className="font-semibold">Why Choose Us</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mt-4 text-white leading-tight">
            Kenapa Pilih{' '}
            <span className="text-gradient">DjokiCoding</span>?
          </h2>
          <p className="text-dark-text-muted mt-4 max-w-2xl mx-auto text-base md:text-lg px-4">
            Keunggulan yang membuat tugas dan project IT lo jadi lebih mudah dan berkualitas
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {reasons.map((reason, idx) => (
            <div
              key={idx}
              className={`group relative glass border border-purple-accent/20 rounded-2xl p-6 md:p-8 shadow-xl fade-in ${
                visible ? 'is-visible' : ''
              }`}
              style={{ transitionDelay: `${idx * 80}ms` }}
            >
              {/* Icon Container */}
              <div className="relative mb-4 md:mb-6">
                <div className="inline-flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-xl md:rounded-2xl glass border border-purple-accent/30 text-2xl md:text-3xl">
                  {reason.icon}
                </div>
              </div>

              <h3 className="font-bold text-lg md:text-xl mb-2 md:mb-3 text-white">
                {reason.title}
              </h3>
              <p className="text-dark-text-muted text-sm md:text-base leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs

