import { useState, useRef, useEffect } from 'react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const Projects = () => {
  const [ref, visible] = useScrollAnimation()
  const sliderRef = useRef(null)
  const [currentIndex, setCurrentIndex] = useState(0)

  const projects = [
    {
      image: '/img/project1.png',
      title: 'Web Development',
      description: 'Tracking Pengiriman Barang',
    },
    {
      image: '/img/project2.png',
      title: 'Web Development',
      description: 'Kampaiyn - Jangkau Pasar Baru dengan Influencer Mikro',
    },
  ]

  const scrollToIndex = (index) => {
    if (sliderRef.current) {
      const cardWidth = sliderRef.current.children[0]?.offsetWidth || 0
      const gap = 32 // gap-8 = 2rem = 32px
      const scrollPosition = index * (cardWidth + gap)
      sliderRef.current.scrollTo({
        left: scrollPosition,
        behavior: 'smooth',
      })
      setCurrentIndex(index)
    }
  }

  const handleNext = () => {
    const nextIndex =
      currentIndex < projects.length - 1 ? currentIndex + 1 : 0
    scrollToIndex(nextIndex)
  }

  const handlePrev = () => {
    const prevIndex = currentIndex > 0 ? currentIndex - 1 : projects.length - 1
    scrollToIndex(prevIndex)
  }

  useEffect(() => {
    const slider = sliderRef.current
    if (!slider) return

    const handleScroll = () => {
      const cardWidth = slider.children[0]?.offsetWidth || 0
      const gap = 32
      const scrollLeft = slider.scrollLeft
      const index = Math.round(scrollLeft / (cardWidth + gap))
      setCurrentIndex(index)
    }

    slider.addEventListener('scroll', handleScroll)
    return () => slider.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section id="projects" className="py-12 md:py-20 bg-dark-surface relative overflow-hidden animated-gradient">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-accent/5 rounded-full"></div>
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-pink-500/5 rounded-full"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div
          ref={ref}
          className={`flex flex-col md:flex-row items-center justify-between mb-12 gap-6 scale-up ${
            visible ? 'is-visible' : ''
          }`}
        >
          <div>
            <div className="text-sm inline-block px-4 py-2 rounded-full glass text-purple-accent border border-purple-accent/30 mb-4">
              Our Projects
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mt-4 text-white">
              Galeri <span className="text-gradient">Proyek</span>
            </h2>
            <p className="text-dark-text-muted mt-2 max-w-xl text-sm md:text-base">
              Hasil kerja kami yang sudah diimplementasikan dengan teknologi terdepan
            </p>
          </div>
          <div className="flex gap-2 md:gap-3">
            <button
              onClick={handlePrev}
              className="p-3 md:p-4 rounded-lg md:rounded-xl glass border border-purple-accent/30 text-white"
              aria-label="Previous project"
            >
              <svg
                className="w-4 h-4 md:w-5 md:h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
            <button
              onClick={handleNext}
              className="p-3 md:p-4 rounded-lg md:rounded-xl glass border border-purple-accent/30 text-white"
              aria-label="Next project"
            >
              <svg
                className="w-4 h-4 md:w-5 md:h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9 6l6 6-6 6" />
              </svg>
            </button>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-3xl">
          {/* Progress Indicator */}
          <div className="flex justify-center gap-2 mb-6">
            {projects.map((_, idx) => (
              <div
                key={idx}
                className={`h-2 rounded-full transition-all duration-300 ${
                  currentIndex === idx
                    ? 'w-8 bg-purple-accent glow-purple'
                    : 'w-2 bg-dark-border'
                }`}
              ></div>
            ))}
          </div>

          <div
            ref={sliderRef}
            className="flex gap-8 overflow-x-auto snap-x snap-mandatory scrollbar-hide scroll-smooth pb-4"
          >
            {projects.map((project, idx) => (
              <article
                key={idx}
                className="flex-shrink-0 w-full sm:w-1/2 snap-start glass border border-purple-accent/20 rounded-3xl overflow-hidden shadow-lg relative"
              >

                {/* Image Container */}
                <div className="relative overflow-hidden">
                  <img
                    className="w-full h-[280px] sm:h-[360px] md:h-[420px] object-cover"
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                  />
                </div>

                <div className="p-8 relative z-10">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-2 h-2 rounded-full bg-purple-accent glow-purple"></div>
                    <h3 className="text-2xl font-extrabold text-white">
                      {project.title}
                    </h3>
                  </div>
                  <p className="text-dark-text-muted">
                    {project.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Projects

