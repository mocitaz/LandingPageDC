import { useState } from 'react'

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    taskType: '',
    description: '',
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Format pesan untuk WhatsApp
    const message = `Halo DjokiCoding! 🚀

Saya tertarik dengan layanan Anda:`

    // Encode message untuk URL
    const encodedMessage = encodeURIComponent(message)
    const whatsappUrl = `https://wa.me/6285174424245?text=${encodedMessage}`
    
    // Buka WhatsApp
    window.open(whatsappUrl, '_blank')
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      taskType: '',
      description: '',
    })
  }

  const taskTypes = [
    'Tugas Coding',
    'Tugas Web Development',
    'Tugas Mobile App',
    'Tugas Database',
    'Tugas Laporan',
    'Project Skripsi',
    'Project Freelance',
    'Lainnya',
  ]

  return (
    <section id="contact" className="py-12 md:py-20 bg-dark-surface relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-accent/5 rounded-full"></div>
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-pink-500/5 rounded-full"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div
          className={`text-center mb-12`}
        >
          <div className="text-sm inline-block px-4 py-2 rounded-full glass text-purple-accent border border-purple-accent/30 mb-4">
            Konsultasi
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mt-4 text-white">
            Konsultasi{' '}
            <span className="text-gradient">Gratis</span>
          </h2>
          <p className="text-dark-text-muted mt-4 max-w-2xl mx-auto text-base md:text-lg px-4">
            Isi form di bawah ini, kami akan langsung hubungi lo via WhatsApp untuk diskusi lebih lanjut!
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <form
            onSubmit={handleSubmit}
            className="glass border border-purple-accent/20 rounded-xl md:rounded-2xl p-6 md:p-8 shadow-xl"
          >
            <div className="space-y-5 md:space-y-6">
              {/* Nama */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-semibold text-white mb-2"
                >
                  Nama Lengkap <span className="text-purple-accent">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Masukkan nama lengkap"
                  className="w-full px-4 py-3 rounded-lg bg-dark-card border border-dark-border text-white placeholder-dark-text-muted focus:outline-none focus:border-purple-accent transition-colors duration-200"
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold text-white mb-2"
                >
                  Email <span className="text-purple-accent">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="nama@email.com"
                  className="w-full px-4 py-3 rounded-lg bg-dark-card border border-dark-border text-white placeholder-dark-text-muted focus:outline-none focus:border-purple-accent transition-colors duration-200"
                />
              </div>

              {/* Jenis Tugas */}
              <div>
                <label
                  htmlFor="taskType"
                  className="block text-sm font-semibold text-white mb-2"
                >
                  Jenis Tugas/Project <span className="text-purple-accent">*</span>
                </label>
                <select
                  id="taskType"
                  name="taskType"
                  value={formData.taskType}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-dark-card border border-dark-border text-white focus:outline-none focus:border-purple-accent transition-colors duration-200"
                >
                  <option value="" disabled>
                    Pilih jenis tugas/project
                  </option>
                  {taskTypes.map((type, idx) => (
                    <option key={idx} value={type} className="bg-dark-card">
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              {/* Deskripsi */}
              <div>
                <label
                  htmlFor="description"
                  className="block text-sm font-semibold text-white mb-2"
                >
                  Deskripsi Tugas/Project <span className="text-purple-accent">*</span>
                </label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Jelaskan detail tugas atau project yang perlu dikerjakan. Contoh: Tugas membuat aplikasi web untuk sistem inventory dengan fitur CRUD, login, dan laporan..."
                  className="w-full px-4 py-3 rounded-lg bg-dark-card border border-dark-border text-white placeholder-dark-text-muted focus:outline-none focus:border-purple-accent transition-colors duration-200 resize-none"
                ></textarea>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-purple-accent via-purple-600 to-purple-accent text-white font-semibold px-6 py-4 rounded-full shadow-lg text-base md:text-lg flex items-center justify-center gap-2 border border-purple-accent/50"
              >
                <i className="fab fa-whatsapp text-xl"></i>
                <span>Kirim via WhatsApp</span>
              </button>

              <p className="text-center text-dark-text-muted text-xs md:text-sm">
                Dengan mengisi form ini, kamu setuju untuk dihubungi via WhatsApp
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

export default ContactForm

