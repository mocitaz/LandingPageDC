import { useScrollAnimation } from '../hooks/useScrollAnimation'

const Testimonials = () => {
  const [ref, visible] = useScrollAnimation()

  const testimonials = [
    {
      name: 'Budi Santoso',
      role: 'Mahasiswa',
      avatar: <i className="fas fa-user-graduate"></i>,
      text: 'DjokiCoding beneran keren! Proyek web saya selesai cepat dan hasilnya mantap. Recommended banget!',
      rating: 5,
    },
    {
      name: 'Siti Aminah',
      role: 'Freelancer',
      avatar: <i className="fas fa-briefcase"></i>,
      text: 'Bantuan mereka untuk tugas kuliah sangat membantu. Quality codingnya oke banget, ga pernah kecewa!',
      rating: 5,
    },
    {
      name: 'Ahmad Rahman',
      role: 'Mahasiswa Teknik Elektro',
      avatar: <i className="fas fa-briefcase"></i>,
      text: 'Tim DjokiCoding profesional banget. Aplikasi mobile yang mereka develop sesuai ekspektasi bahkan lebih!',
      rating: 5,
    },
    {
      name: 'Diana Putri',
      role: 'Web Developer',
      avatar: <i className="fas fa-briefcase"></i>,
      text: 'Pelayanan mereka sangat responsif dan komunikatif. Proyek database management saya selesai tepat waktu dengan kualitas tinggi!',
      rating: 5,
    },
    {
      name: 'Rizki Pratama',
      role: 'Mahasiswa Teknik Informatika',
      avatar: <i className="fas fa-user-graduate"></i>,
      text: 'Mentoring mereka membantu saya memahami konsep programming dengan lebih baik. Sekarang saya jadi lebih percaya diri ngoding!',
      rating: 5,
    },
    {
      name: 'Linda Sari',
      role: 'Business Owner',
      avatar: <i className="fas fa-briefcase"></i>,
      text: 'Website e-commerce yang mereka buat untuk bisnis saya sangat user-friendly dan performancenya bagus. Customer puas!',
      rating: 5,
    },
  ]

  return (
    <section className="py-12 md:py-20 bg-dark-bg relative overflow-hidden animated-gradient">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-purple-accent/3 rounded-full"></div>
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-blue-500/3 rounded-full"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div
          ref={ref}
          className={`text-center mb-12 scale-up ${visible ? 'is-visible' : ''}`}
        >
          <div className="text-sm inline-block px-4 py-2 rounded-full glass text-purple-accent border border-purple-accent/30 mb-4">
            Testimonials
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mt-4 text-white">
            Apa Kata{' '}
            <span className="text-gradient">Klien Kami</span>?
          </h2>
          <p className="text-dark-text-muted mt-4 max-w-2xl mx-auto text-base md:text-lg px-4">
            Dari mahasiswa sampai profesional, semuanya puas dengan layanan kami
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 lg:gap-8">
          {testimonials.map((testimonial, idx) => (
            <div
              key={idx}
              className={`glass border border-purple-accent/20 rounded-xl md:rounded-2xl p-5 md:p-6 lg:p-8 shadow-xl fade-in ${
                visible ? 'is-visible' : ''
              }`}
              style={{ transitionDelay: `${idx * 150}ms` }}
            >

              {/* Rating Stars */}
              <div className="flex gap-1 mb-3 md:mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-base md:text-lg"><i className="fas fa-star"></i></span>
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-dark-text-muted mb-4 md:mb-6 leading-relaxed text-justify italic text-sm md:text-base">
                "{testimonial.text}"
              </p>

              {/* Author Info */}
              <div className="flex items-center gap-2 md:gap-3 pt-3 md:pt-4 border-t border-purple-accent/20">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full glass border border-purple-accent/30 flex items-center justify-center text-xl md:text-2xl flex-shrink-0">
                  {testimonial.avatar}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-bold text-white text-sm md:text-base truncate">{testimonial.name}</div>
                  <div className="text-xs md:text-sm text-dark-text-muted truncate">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials

