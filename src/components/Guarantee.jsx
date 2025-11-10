import { useScrollAnimation } from '../hooks/useScrollAnimation'

const Guarantee = () => {
  const [ref, visible] = useScrollAnimation()

  const guarantees = [
    {
      icon: <i className="fas fa-lock"></i>,
      title: '100% Original Code',
      description: 'Semua code yang kami buat adalah original, tidak copy-paste, dan bisa dijelaskan konsepnya',
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      icon: <i className="fas fa-check-circle"></i>,
      title: 'Revisi Gratis',
      description: 'Ada yang kurang atau perlu ditambah? Revisi gratis sampai kamu puas tanpa tambahan biaya',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      icon: <i className="fas fa-shield-alt"></i>,
      title: 'Privasi Terjamin',
      description: 'Data dan informasi tugas kamu dijamin aman dan tidak akan dibagikan ke pihak lain',
      gradient: 'from-green-500 to-emerald-500',
    },
    {
      icon: <i className="fas fa-clock"></i>,
      title: 'Tepat Waktu',
      description: 'Komitmen kami adalah selesai sesuai deadline. Kalau telat, ada kompensasi yang sesuai!',
      gradient: 'from-yellow-500 to-orange-500',
    },
    {
      icon: <i className="fas fa-clipboard-list"></i>,
      title: 'Dokumentasi Lengkap',
      description: 'Setiap tugas/project dilengkapi dengan dokumentasi, flowchart, dan penjelasan code yang jelas',
      gradient: 'from-red-500 to-pink-500',
    },
    {
      icon: <i className="fas fa-comments"></i>,
      title: 'Support 24/7',
      description: 'Kami siap membantu kapanpun kamu butuh. Chat WhatsApp, kami respons cepat!',
      gradient: 'from-indigo-500 to-purple-500',
    },
  ]

  return (
    <section className="py-12 md:py-20 bg-dark-bg relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-purple-accent/5 rounded-full"></div>
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-blue-500/5 rounded-full"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div
          ref={ref}
          className={`text-center mb-12 scale-up ${visible ? 'is-visible' : ''}`}
        >
          <div className="text-sm inline-block px-4 py-2 rounded-full glass text-purple-accent border border-purple-accent/30 mb-4">
            Jaminan Kami
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mt-4 text-white">
            Komitmen{' '}
            <span className="text-gradient">Kepuasan</span> Lo
          </h2>
          <p className="text-dark-text-muted mt-4 max-w-2xl mx-auto text-base md:text-lg px-4">
            Jaminan yang membuat lo bisa order dengan tenang dan yakin
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 lg:gap-8">
          {guarantees.map((guarantee, idx) => (
            <div
              key={idx}
              className={`glass border border-purple-accent/20 rounded-xl md:rounded-2xl p-5 md:p-6 lg:p-8 shadow-xl fade-in ${
                visible ? 'is-visible' : ''
              }`}
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              {/* Icon */}
              <div className="mb-4 md:mb-6 flex items-center gap-3 sm:gap-4">
                <div className={`w-14 h-14 md:w-16 md:h-16 rounded-lg md:rounded-xl glass border border-purple-accent/30 flex items-center justify-center text-2xl md:text-3xl flex-shrink-0`}>
                  {guarantee.icon}
                </div>
                <h3 className="font-extrabold text-xl md:text-2xl text-white">
                  {guarantee.title}
                </h3>
              </div>

              <p className="text-dark-text-muted text-sm md:text-base leading-relaxed">
                {guarantee.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Guarantee

