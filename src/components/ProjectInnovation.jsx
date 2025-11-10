import { useScrollAnimation } from '../hooks/useScrollAnimation'

const ProjectInnovation = () => {
  const [ref1, visible1] = useScrollAnimation()

  return (
    <section
      id="projects-innovation"
      className="py-12 md:py-20 bg-dark-bg relative overflow-hidden animated-gradient"
    >
      {/* Background Effects - Simplified */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-purple-accent/5 rounded-full"></div>
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-pink-500/5 rounded-full"></div>
      </div>

      <div className="container mx-auto px-6 max-w-4xl relative z-10">
        <div
          ref={ref1}
          className={`slide-in-left ${visible1 ? 'is-visible' : ''}`}
        >
          <div className="text-sm inline-block px-4 py-2 rounded-full glass text-purple-accent border border-purple-accent/30 mb-6">
            Project IT
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4 md:mb-6 text-white leading-tight">
            Project IT{' '}
            <span className="text-gradient">Kamu</span>, Kami Realisasikan!
          </h2>
          <p className="text-dark-text-muted text-base md:text-lg text-justify leading-relaxed mb-4 md:mb-6">
            Dari project skripsi, tugas akhir, sampai project freelance. Kami bantu 
            realisasikan ide project IT kamu jadi aplikasi yang bisa dipakai dan 
            dipresentasikan dengan bangga. Code berkualitas, dokumentasi lengkap, 
            dan siap deploy!
          </p>

          {/* Feature List */}
          <div className="space-y-3">
            {[
              'Project sesuai requirement dan spesifikasi',
              'Code clean & well-documented',
              'Dokumentasi lengkap (README, Flowchart, dll)',
              'Support sampai project selesai & deploy',
            ].map((feature, idx) => (
              <div
                key={idx}
                className="flex items-center gap-3 glass px-4 py-2 rounded-lg border border-purple-accent/20"
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                <div className="w-6 h-6 rounded-full bg-purple-accent/20 flex items-center justify-center glow-purple">
                  <span className="text-purple-accent text-sm">✓</span>
                </div>
                <span className="text-dark-text group-hover:text-white transition-colors">
                  {feature}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProjectInnovation

