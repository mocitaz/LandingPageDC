import { useScrollAnimation } from '../hooks/useScrollAnimation'

const AssignmentTypes = () => {
  const [ref, visible] = useScrollAnimation()

  const assignmentTypes = [
    {
      title: 'Tugas Coding',
      description: 'Semua tugas coding dari berbagai bahasa pemrograman',
      items: [
        'Java, Python, C++, JavaScript',
        'Struktur Data & Algoritma',
        'Object Oriented Programming',
        'Functional Programming',
      ],
      icon: <i className="fas fa-laptop-code"></i>,
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      title: 'Tugas Web',
      description: 'Frontend, Backend, atau Fullstack Development',
      items: [
        'HTML, CSS, JavaScript',
        'React, Vue, Angular',
        'Node.js, PHP, Laravel',
        'Database Integration',
      ],
      icon: <i className="fas fa-globe"></i>,
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'Tugas Mobile',
      description: 'Aplikasi Android dan iOS development',
      items: [
        'Android (Java/Kotlin)',
        'iOS (Swift)',
        'React Native, Flutter',
        'API Integration',
      ],
      icon: <i className="fas fa-mobile-alt"></i>,
      gradient: 'from-green-500 to-emerald-500',
    },
    {
      title: 'Tugas Database',
      description: 'SQL, Database Design, dan Management',
      items: [
        'MySQL, PostgreSQL',
        'Database Design & Normalization',
        'Query Optimization',
        'ERD & Database Documentation',
      ],
      icon: <i className="fas fa-database"></i>,
      gradient: 'from-yellow-500 to-orange-500',
    },
    {
      title: 'Tugas Laporan',
      description: 'Dokumentasi dan laporan project',
      items: [
        'Laporan Teknis',
        'Dokumentasi Code',
        'Flowchart & Diagram',
        'Presentasi Project',
      ],
      icon: <i className="fas fa-file-alt"></i>,
      gradient: 'from-red-500 to-pink-500',
    },
    {
      title: 'Project Skripsi',
      description: 'Bantuan project skripsi dan tugas akhir',
      items: [
        'System Analysis & Design',
        'Full Stack Development',
        'Testing & Deployment',
        'Dokumentasi Skripsi',
      ],
      icon: <i className="fas fa-graduation-cap"></i>,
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
            Jenis Tugas
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mt-4 text-white">
            Semua Tipe Tugas{' '}
            <span className="text-gradient">IT</span>
          </h2>
          <p className="text-dark-text-muted mt-4 max-w-2xl mx-auto text-base md:text-lg px-4">
            Dari tugas coding sederhana sampai project skripsi kompleks, semua bisa kami handle!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 lg:gap-8">
          {assignmentTypes.map((type, idx) => (
            <div
              key={idx}
              className={`glass border border-purple-accent/20 rounded-xl md:rounded-2xl p-5 md:p-6 lg:p-8 shadow-xl overflow-hidden fade-in ${
                visible ? 'is-visible' : ''
              }`}
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              {/* Icon */}
              <div className="mb-4 md:mb-6 flex items-center gap-3 sm:gap-4">
                <div className={`w-14 h-14 md:w-16 md:h-16 rounded-lg md:rounded-xl glass border border-purple-accent/30 flex items-center justify-center text-2xl md:text-3xl flex-shrink-0`}>
                  {type.icon}
                </div>
                <h3 className="font-extrabold text-xl md:text-2xl text-white">
                  {type.title}
                </h3>
              </div>

              <p className="text-dark-text-muted mb-4 md:mb-6 text-sm md:text-base leading-relaxed">
                {type.description}
              </p>

              <ul className="space-y-2 md:space-y-3">
                {type.items.map((item, itemIdx) => (
                  <li
                    key={itemIdx}
                    className="flex items-center gap-2 md:gap-3 text-dark-text text-sm md:text-base"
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
          ))}
        </div>
      </div>
    </section>
  )
}

export default AssignmentTypes

