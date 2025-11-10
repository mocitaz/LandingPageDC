import { useScrollAnimation } from '../hooks/useScrollAnimation'

const TipsTricks = () => {
  const [ref, visible] = useScrollAnimation()

  const tips = [
    {
      icon: <i className="fas fa-lightbulb"></i>,
      title: 'Tips Belajar Coding Efektif',
      description: 'Mulai dari dasar, practice setiap hari, dan jangan takut error. Error adalah guru terbaik!',
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      icon: <i className="fas fa-pencil-alt"></i>,
      title: 'Cara Menulis Laporan yang Baik',
      description: 'Sertakan flowchart, pseudocode, dan dokumentasi lengkap. Dosen akan lebih menghargai!',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      icon: <i className="fas fa-bolt"></i>,
      title: 'Manajemen Waktu Tugas IT',
      description: 'Breakdown tugas besar jadi task kecil, set deadline untuk setiap task, dan jangan menunda!',
      gradient: 'from-yellow-500 to-orange-500',
    },
    {
      icon: <i className="fas fa-search"></i>,
      title: 'Debugging yang Efektif',
      description: 'Gunakan console.log, breakpoint, dan baca error message dengan teliti. Jangan langsung panic!',
      gradient: 'from-green-500 to-emerald-500',
    },
    {
      icon: <i className="fas fa-book"></i>,
      title: 'Sumber Belajar Terpercaya',
      description: 'Gunakan dokumentasi resmi, tutorial berkualitas, dan jangan hanya copy-paste code!',
      gradient: 'from-red-500 to-pink-500',
    },
    {
      icon: <i className="fas fa-handshake"></i>,
      title: 'Kolaborasi dengan Tim',
      description: 'Komunikasi jelas, bagi tugas sesuai kemampuan, dan gunakan version control (Git)!',
      gradient: 'from-indigo-500 to-purple-500',
    },
  ]

  return (
    <section className="py-12 md:py-20 bg-dark-surface relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-accent/5 rounded-full"></div>
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-pink-500/5 rounded-full"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div
          ref={ref}
          className={`text-center mb-12 scale-up ${visible ? 'is-visible' : ''}`}
        >
          <div className="text-sm inline-block px-4 py-2 rounded-full glass text-purple-accent border border-purple-accent/30 mb-4">
            Tips & Tricks
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mt-4 text-white">
            Tips{' '}
            <span className="text-gradient">Sukses</span> Mahasiswa IT
          </h2>
          <p className="text-dark-text-muted mt-4 max-w-2xl mx-auto text-base md:text-lg px-4">
            Tips praktis untuk membantu lo jadi mahasiswa IT yang lebih produktif dan sukses
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 lg:gap-8">
          {tips.map((tip, idx) => (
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
                  {tip.icon}
                </div>
                <h3 className="font-extrabold text-xl md:text-2xl text-white">
                  {tip.title}
                </h3>
              </div>

              <p className="text-dark-text-muted text-sm md:text-base leading-relaxed">
                {tip.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TipsTricks

