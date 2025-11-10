import { useScrollAnimation } from '../hooks/useScrollAnimation'

const TechStack = () => {
  const [ref, visible] = useScrollAnimation()

  const technologies = [
    { name: 'React', icon: <i className="fab fa-react"></i>, color: 'from-blue-500 to-cyan-500' },
    { name: 'Node.js', icon: <i className="fab fa-node-js"></i>, color: 'from-green-500 to-emerald-500' },
    { name: 'Python', icon: <i className="fab fa-python"></i>, color: 'from-yellow-500 to-orange-500' },
    { name: 'JavaScript', icon: <i className="fab fa-js-square"></i>, color: 'from-yellow-400 to-yellow-600' },
    { name: 'TypeScript', icon: <i className="fas fa-book"></i>, color: 'from-blue-600 to-blue-800' },
    { name: 'MongoDB', icon: <i className="fas fa-leaf"></i>, color: 'from-green-600 to-emerald-600' },
    { name: 'PostgreSQL', icon: <i className="fas fa-database"></i>, color: 'from-blue-700 to-blue-900' },
    { name: 'Docker', icon: <i className="fab fa-docker"></i>, color: 'from-blue-400 to-cyan-400' },
    { name: 'AWS', icon: <i className="fab fa-aws"></i>, color: 'from-orange-500 to-red-500' },
    { name: 'Git', icon: <i className="fab fa-git-alt"></i>, color: 'from-orange-600 to-red-600' },
    { name: 'GraphQL', icon: <i className="fas fa-gem"></i>, color: 'from-pink-500 to-purple-500' },
    { name: 'Flutter', icon: <i className="fas fa-mobile-alt"></i>, color: 'from-blue-400 to-cyan-400' },
  ]

  return (
    <section className="py-12 md:py-20 bg-dark-surface relative overflow-hidden animated-gradient">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-purple-accent/3 rounded-full"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500/3 rounded-full"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div
          ref={ref}
          className={`text-center mb-12 scale-up ${visible ? 'is-visible' : ''}`}
        >
          <div className="text-sm inline-block px-4 py-2 rounded-full glass text-purple-accent border border-purple-accent/30 mb-4">
            Tech Stack
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mt-4 text-white">
            Teknologi{' '}
            <span className="text-gradient">Kekinian</span> yang Kami Kuasai
          </h2>
          <p className="text-dark-text-muted mt-4 max-w-2xl mx-auto text-base md:text-lg px-4">
            Menggunakan teknologi terdepan untuk memberikan solusi terbaik
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-4 lg:gap-6">
          {technologies.map((tech, idx) => (
            <div
              key={idx}
              className={`glass border border-purple-accent/20 rounded-lg md:rounded-xl p-3 md:p-4 lg:p-6 shadow-lg fade-in ${
                visible ? 'is-visible' : ''
              }`}
              style={{ transitionDelay: `${idx * 50}ms` }}
            >
              {/* Tech Icon & Name */}
              <div className="flex flex-col items-center gap-2 md:gap-3">
                <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
                  {tech.icon}
                </div>
                <div className="text-xs sm:text-sm md:text-base font-semibold text-white text-center">
                  {tech.name}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TechStack

