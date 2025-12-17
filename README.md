# Random Music Player 🎵

Aplikasi pemutar musik random yang mengambil lagu langsung dari **YouTube** secara acak.

## ✨ Fitur

- ✅ **Truly Random Music** - Lagu benar-benar random dari YouTube
- ✅ **3 Tombol Kontrol** - Play/Pause, Previous, Next
- ✅ **Auto-Play** - Otomatis play lagu berikutnya
- ✅ **Keyboard Shortcuts** - Space (play/pause), Arrow Left (previous), Arrow Right (next)
- ✅ **Modern Design** - Glassmorphism dengan animasi smooth

## 🚀 Cara Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Dapatkan YouTube API Key (GRATIS)

Untuk memutar lagu dari YouTube, Anda memerlukan API Key:

1. Buka [Google Cloud Console](https://console.cloud.google.com/)
2. Buat project baru atau pilih project yang sudah ada
3. Enable **YouTube Data API v3**:
   - Di menu kiri, pilih "APIs & Services" > "Library"
   - Cari "YouTube Data API v3"
   - Klik "Enable"
4. Buat Credentials:
   - Di menu kiri, pilih "APIs & Services" > "Credentials"
   - Klik "Create Credentials" > "API Key"
   - Copy API Key yang dibuat

### 3. Setup Environment Variable

1. Copy file `.env.example` menjadi `.env`:
   ```bash
   cp .env.example .env
   ```

2. Buka file `.env` dan masukkan API key Anda:
   ```env
   VITE_YOUTUBE_API_KEY=your_youtube_api_key_here
   ```

### 4. Jalankan Aplikasi

```bash
npm run dev
```

Aplikasi akan berjalan di `http://localhost:5173`

## 🎮 Cara Menggunakan

1. **Play** - Klik tombol tengah untuk memutar lagu random dari YouTube
2. **Next** - Klik tombol kanan untuk skip ke lagu random berikutnya
3. **Previous** - Klik tombol kiri untuk play lagu random lainnya

## 📁 Struktur File

```
/random/2/
├── index.html       # Struktur HTML
├── style.css        # Styling dan animasi
├── app.js           # Logic JavaScript + YouTube API
├── .env             # Environment variables (API Key)
├── .env.example     # Template environment variables
├── .gitignore       # Git ignore file
├── package.json     # NPM configuration
└── README.md        # Dokumentasi
```

## 🎯 Cara Kerja Random

Aplikasi ini menggunakan strategi random berlapis:

1. **Random Query** - Memilih query search random dari 25+ kategori musik
2. **Random Page** - Mengambil hasil dari halaman random
3. **Random Selection** - Memilih video random dari 50 hasil search

Kombinasi ini menghasilkan lagu yang **benar-benar random** dari jutaan video musik di YouTube.

## ⚠️ Catatan

- API Key gratis memiliki quota 10,000 requests/day
- File `.env` tidak boleh di-commit ke Git (sudah ada di .gitignore)
- Jika API Key gagal, aplikasi akan menggunakan fallback songs
- Lagu yang diputar bergantung pada hasil search YouTube
- Gunakan `npm run build` untuk production build

## 🎨 Teknologi

- HTML5
- CSS3 (Glassmorphism Design)
- Vanilla JavaScript
- Vite (Build Tool & Dev Server)
- YouTube IFrame API
- YouTube Data API v3

## 📝 Lisensi

Free to use - Enjoy the music! 🎶
