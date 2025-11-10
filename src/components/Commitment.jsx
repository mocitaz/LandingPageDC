import { useScrollAnimation } from '../hooks/useScrollAnimation'

const Commitment = () => {
  const [ref, visible] = useScrollAnimation()

  const commitments = [
    {
      icon: <i className="fas fa-laptop-code"></i>,
      title: 'Expert Coding & IT Solutions',
      description:
        'Tim kami ahli dalam berbagai bahasa pemrograman dan teknologi IT terbaru. Tugas coding kamu dijamin selesai dengan kualitas terbaik!',
    },
    {
      icon: <i className="fas fa-book"></i>,
      title: 'Semua Tugas Kuliah IT',
      description:
        'Dari tugas coding sederhana sampai project skripsi kompleks, semua bisa kami handle. Sesuai deadline dan sesuai ketentuan dosen!',
    },
    {
      icon: <i className="fas fa-sync-alt"></i>,
      title: 'Revisi Sampai Puas',
      description:
        'Ada yang kurang atau perlu ditambah? Revisi gratis sampai kamu puas. Komitmen kami adalah kepuasan kamu!',
    },
  ]

  return (
    <section
      id="commitment"
      className="py-12 md:py-20 bg-dark-surface relative industrial-pattern animated-gradient"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-accent/3 rounded-full"></div>
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-pink-500/3 rounded-full"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div
          ref={ref}
          className={`text-center mb-12 scale-up ${visible ? 'is-visible' : ''}`}
        >
          <div className="text-sm inline-block px-4 py-2 rounded-full glass text-purple-accent border border-purple-accent/30 mb-4">
            Komitmen Kami
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mt-4 text-white">
            Komitmen{' '}
            <span className="text-gradient">Kami</span> untuk Tugas & Project Lo
          </h2>
          <p className="text-dark-text-muted mt-4 max-w-2xl mx-auto text-base md:text-lg px-4">
            Komitmen kami adalah membantu tugas dan project IT lo selesai dengan kualitas terbaik dan sesuai deadline
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-8">
          {commitments.map((commitment, idx) => (
            <div
              key={idx}
              className={`glass border border-purple-accent/20 rounded-xl md:rounded-2xl p-5 md:p-6 lg:p-8 text-center shadow-lg fade-in ${
                visible ? 'is-visible' : ''
              }`}
              style={{ transitionDelay: `${idx * 150}ms` }}
            >
              {/* Icon Container */}
              <div className="relative mb-4 md:mb-6">
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-xl md:rounded-2xl glass border border-purple-accent/30 flex items-center justify-center text-3xl md:text-4xl mx-auto">
                  {commitment.icon}
                </div>
              </div>

              <h4 className="font-bold text-lg md:text-xl mb-3 md:mb-4 text-white">
                {commitment.title}
              </h4>
              <p className="text-dark-text-muted text-sm md:text-base leading-relaxed">
                {commitment.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Commitment

