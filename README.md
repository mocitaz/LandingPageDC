# DjokiCoding Landing Page

Website landing page modern dengan dark theme untuk DjokiCoding - layanan IT, coding, dan pengembangan aplikasi.

## Fitur

- ✨ **Dark Theme** - Desain modern dengan tema gelap industrial
- 📱 **Responsive** - Optimized untuk desktop, tablet, dan mobile
- 🎨 **Smooth Animations** - Animasi scroll menggunakan Intersection Observer
- 🔄 **Dark Mode Toggle** - Toggle antara dark dan light mode
- 📋 **FAQ Accordion** - FAQ interaktif dengan React state
- 🖼️ **Project Slider** - Galeri proyek dengan navigation buttons
- 💬 **Floating WhatsApp** - Tombol WhatsApp mengambang untuk kontak cepat
- ⚡ **Fast Performance** - Optimized dengan Vite dan lazy loading images

## Teknologi

- **React 18** - Library UI modern
- **Vite** - Build tool cepat
- **Tailwind CSS** - Utility-first CSS framework
- **Font Awesome** - Icons
- **Poppins Font** - Typography

## Instalasi

1. Clone repository ini:
```bash
git clone <repository-url>
cd DjokiLandingPage
```

2. Install dependencies:
```bash
npm install
```

3. Jalankan development server:
```bash
npm run dev
```

4. Build untuk production:
```bash
npm run build
```

## Struktur Project

```
DjokiLandingPage/
├── public/
│   └── img/          # Gambar-gambar assets
├── src/
│   ├── components/   # Komponen React
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── Stats.jsx
│   │   ├── Services.jsx
│   │   ├── ProjectInnovation.jsx
│   │   ├── Commitment.jsx
│   │   ├── FAQ.jsx
│   │   ├── Projects.jsx
│   │   ├── Footer.jsx
│   │   └── FloatingWhatsApp.jsx
│   ├── context/      # React Context
│   │   └── ThemeContext.jsx
│   ├── hooks/        # Custom Hooks
│   │   └── useScrollAnimation.js
│   ├── App.jsx       # Main App Component
│   ├── main.jsx     # Entry Point
│   └── index.css    # Global Styles
├── index.html
├── package.json
├── vite.config.js
└── tailwind.config.js
```

## Deployment

### Vercel

1. Push code ke GitHub
2. Import project di [Vercel](https://vercel.com)
3. Vercel akan otomatis detect Vite dan deploy

### Netlify

1. Push code ke GitHub
2. Import project di [Netlify](https://netlify.com)
3. Set build command: `npm run build`
4. Set publish directory: `dist`

### Manual Build

```bash
npm run build
# Upload folder dist ke hosting server
```

## Assets

Pastikan folder `public/img/` berisi:
- `icon.png` - Favicon
- `iconwhites.png` - Logo putih untuk footer
- `consult.png` - Hero image
- `buble.png` - Project innovation image
- `ic_project.png` - Icon statistik proyek
- `ic_customer.png` - Icon statistik customer
- `ic_experience.png` - Icon statistik experience
- `project1.png` - Gambar proyek 1
- `project2.png` - Gambar proyek 2

## Customization

### Mengubah Warna Theme

Edit `tailwind.config.js` untuk mengubah warna theme:

```javascript
colors: {
  dark: {
    bg: '#0f0f0f',
    surface: '#1a1a1a',
    // ... warna lainnya
  }
}
```

### Menambah FAQ

Edit array `faqs` di `src/components/FAQ.jsx`:

```javascript
const faqs = [
  {
    question: 'Pertanyaan Anda?',
    answer: 'Jawaban Anda.',
  },
  // ...
]
```

### Menambah Project

Edit array `projects` di `src/components/Projects.jsx`:

```javascript
const projects = [
  {
    image: '/img/project1.png',
    title: 'Judul Project',
    description: 'Deskripsi project',
  },
  // ...
]
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

© 2025 DjokiCoding. All rights reserved.

