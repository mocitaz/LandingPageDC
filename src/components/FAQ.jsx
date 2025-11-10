import { useState } from 'react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const FAQ = () => {
  const [ref, visible] = useScrollAnimation()
  const [openIndex, setOpenIndex] = useState(null)

  const faqs = [
    {
      question: 'Layanan apa saja yang DjokiCoding tawarkan?',
      answer:
        'Kami menawarkan jasa pengerjaan tugas kuliah IT (coding, web, mobile, database), project IT (website, aplikasi, sistem informasi), dan bantuan mata kuliah IT dengan penjelasan lengkap.',
    },
    {
      question: 'Apakah bisa untuk tugas kuliah dan project skripsi?',
      answer:
        'Tentu saja! Kami bisa membantu semua jenis tugas kuliah IT, project akhir, sampai project skripsi. Semua dikerjakan sesuai ketentuan dosen dan requirement yang diberikan.',
    },
    {
      question: 'Berapa lama waktu pengerjaan tugas/project?',
      answer:
        'Waktu pengerjaan tergantung kompleksitas tugas. Tugas sederhana bisa selesai dalam 1-2 hari, project besar bisa 1-2 minggu. Kami selalu mengusahakan selesai sesuai deadline yang kamu berikan!',
    },
    {
      question: 'Apakah ada jaminan revisi jika ada yang kurang?',
      answer:
        'Ya, kami memberikan revisi gratis sampai kamu puas! Jika ada yang kurang atau perlu ditambah, tinggal kasih tau dan kami revisi tanpa tambahan biaya.',
    },
    {
      question: 'Bagaimana cara order tugas atau project?',
      answer:
        'Gampang banget! Hubungi kami via WhatsApp di tombol floating button, kirimkan detail tugas/project yang perlu dikerjakan, kita diskusikan requirement dan harga, lalu kami mulai kerjakan. Simple!',
    },
    {
      question: 'Apakah code yang dikerjakan original dan tidak plagiat?',
      answer:
        'Tentu! Semua code yang kami buat adalah original dan tidak copy-paste. Kami juga menyediakan dokumentasi lengkap untuk memudahkan kamu memahami code yang dibuat.',
    },
  ]

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" className="py-12 md:py-20 bg-dark-bg relative overflow-hidden animated-gradient">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-accent/3 rounded-full"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-500/3 rounded-full"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div
          ref={ref}
          className={`text-center mb-12 scale-up ${visible ? 'is-visible' : ''}`}
        >
          <div className="text-sm inline-block px-4 py-2 rounded-full glass text-purple-accent border border-purple-accent/30 mb-4">
            FAQ
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mt-4 text-white">
            Pertanyaan yang{' '}
            <span className="text-gradient">Sering Diajukan</span>
          </h2>
          <p className="text-dark-text-muted mt-4 max-w-2xl mx-auto text-base md:text-lg px-4">
            Temukan jawaban untuk pertanyaan umum tentang layanan kami
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`mb-3 md:mb-4 glass border border-purple-accent/20 rounded-xl md:rounded-2xl p-4 md:p-6 fade-in ${
                visible ? 'is-visible' : ''
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >

              <div
                className="flex justify-between items-start gap-3 cursor-pointer"
                onClick={() => toggleFAQ(index)}
              >
                <h3 className="font-semibold text-base md:text-lg lg:text-xl text-white flex-1">
                  {faq.question}
                </h3>
                <div
                  className={`flex-shrink-0 w-8 h-8 md:w-10 md:h-10 rounded-full glass border border-purple-accent/30 flex items-center justify-center text-purple-accent transition-all duration-300 ${
                    openIndex === index
                      ? 'rotate-180 bg-purple-accent/20'
                      : ''
                  }`}
                >
                  <i className="fas fa-chevron-down"></i>
                </div>
              </div>
              <div
                className={`overflow-hidden transition-all duration-200 ease-in-out ${
                  openIndex === index
                    ? 'max-h-96 mt-3 md:mt-4 opacity-100'
                    : 'max-h-0 opacity-0'
                }`}
              >
                <div className="pt-2 border-t border-purple-accent/20 mt-3 md:mt-4">
                  <p className="text-dark-text-muted text-sm md:text-base text-justify leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQ

