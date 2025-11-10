import { useScrollAnimation } from '../hooks/useScrollAnimation'

const Workflow = () => {
  const [ref, visible] = useScrollAnimation()

  const steps = [
    {
      number: '01',
      title: 'Kirim Tugas/Project',
      description: 'Kirimkan detail tugas atau project yang perlu dikerjakan via WhatsApp',
      icon: <i className="fas fa-upload"></i>,
      color: 'from-blue-500 to-cyan-500',
    },
    {
      number: '02',
      title: 'Diskusi & Quotation',
      description: 'Kita diskusikan requirement, timeline, dan harga yang sesuai',
      icon: <i className="fas fa-comments"></i>,
      color: 'from-purple-500 to-pink-500',
    },
    {
      number: '03',
      title: 'Pengerjaan',
      description: 'Kami kerjakan tugas/project dengan code berkualitas dan sesuai deadline',
      icon: <i className="fas fa-laptop-code"></i>,
      color: 'from-green-500 to-emerald-500',
    },
    {
      number: '04',
      title: 'Review & Revisi',
      description: 'Kamu review hasilnya, jika ada yang kurang bisa revisi gratis',
      icon: <i className="fas fa-check-circle"></i>,
      color: 'from-yellow-500 to-orange-500',
    },
    {
      number: '05',
      title: 'Selesai & Delivery',
      description: 'Tugas/project selesai, dokumentasi lengkap, siap submit!',
      icon: <i className="fas fa-trophy"></i>,
      color: 'from-red-500 to-pink-500',
    },
  ]

  return (
    <section className="py-12 md:py-20 bg-dark-surface relative overflow-hidden animated-gradient">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-accent/3 rounded-full"></div>
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-cyan-500/3 rounded-full"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div
          ref={ref}
          className={`text-center mb-12 md:mb-16 scale-up ${visible ? 'is-visible' : ''}`}
        >
          <div className="inline-flex items-center gap-2 mb-4 glass px-4 py-2 rounded-full text-sm text-purple-accent border border-purple-accent/30">
            <span className="text-lg"><i className="fas fa-sync-alt"></i></span>
            <span className="font-semibold">Our Workflow</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mt-4 text-white leading-tight">
            Cara Kami{' '}
            <span className="text-gradient">Bekerja</span>
          </h2>
          <p className="text-dark-text-muted mt-4 max-w-2xl mx-auto text-base md:text-lg px-4">
            Proses sederhana dan transparan dari kamu kirim tugas sampai selesai dan siap submit
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-5xl mx-auto">
          {/* Static Connecting Line */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 transform -translate-y-1/2">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-accent/20 via-purple-accent/40 to-purple-accent/20"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 md:gap-6 lg:gap-4">
            {steps.map((step, idx) => (
              <div
                key={idx}
                className={`relative group fade-in ${visible ? 'is-visible' : ''}`}
                style={{ transitionDelay: `${idx * 150}ms` }}
              >
                {/* Step Card */}
                <div className="relative glass border border-purple-accent/20 rounded-2xl p-5 md:p-6 lg:p-8 shadow-xl text-center h-full flex flex-col">
                  {/* Step Number */}
                  <div className="absolute -top-3 md:-top-4 left-1/2 transform -translate-x-1/2 w-10 h-10 md:w-12 md:h-12 rounded-full glass border-2 border-purple-accent/50 flex items-center justify-center text-white font-bold text-xs md:text-sm bg-dark-card">
                    {step.number}
                  </div>

                  {/* Icon */}
                  <div className="mt-6 md:mt-4 mb-3 md:mb-4 flex justify-center">
                    <div className="w-12 h-12 md:w-16 md:h-16 rounded-xl glass border border-purple-accent/30 flex items-center justify-center text-2xl md:text-3xl">
                      {step.icon}
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="font-bold text-lg mb-3 text-white">
                    {step.title}
                  </h3>
                  <p className="text-dark-text-muted text-sm leading-relaxed flex-grow">
                    {step.description}
                  </p>
                </div>

              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Workflow

