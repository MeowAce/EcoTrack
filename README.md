# 🌱 EcoTrack 2026

EcoTrack adalah aplikasi web *dashboard* interaktif yang dirancang untuk membantu pengguna melacak dan memvisualisasikan jejak karbon harian mereka dari penggunaan transportasi. Proyek ini dibangun sebagai inisiatif portofolio **Climate Tech** yang mengedepankan kesadaran lingkungan melalui teknologi.

🚀 **[Lihat Live Demo di sini] (https://eco-track-olive-one.vercel.app/)** 

![EcoTrack Preview](image.jpeg)


## ✨ Fitur Utama

* **Kalkulator Emisi Instan:** Menghitung estimasi produksi CO2 (dalam kg) berdasarkan jenis kendaraan (Mobil, Motor, Bus, Sepeda) dan jarak tempuh.
* **Visualisasi Data Dinamis:** Menggunakan *bar chart* interaktif yang otomatis berubah warna (hijau/merah) jika emisi melebihi batas aman harian.
* **Target & Kuota Harian:** Menampilkan ringkasan sisa kuota karbon harian pengguna berdasarkan batas aman (2.0 kg CO2).
* **Penyimpanan Offline (Local-First):** Data perjalanan disimpan dengan aman di dalam `localStorage` browser pengguna, sehingga data tidak hilang saat halaman di-*refresh* tanpa memerlukan database eksternal.
* **Desain Modern & Responsif:** Antarmuka *clean* dan modern yang ramah pengguna di berbagai ukuran layar (Mobile & Desktop).

## 🛠️ Teknologi yang Digunakan

* **Framework:** [React 18](https://react.dev/)
* **Build Tool:** [Vite](https://vitejs.dev/)
* **Styling:** [Tailwind CSS](https://tailwindcss.com/)
* **Data Visualization:** [Recharts](https://recharts.org/)
* **Icons:** [Lucide React](https://lucide.dev/)

## 💻 Cara Menjalankan Proyek Secara Lokal

Jika kamu ingin mengembangkan proyek ini lebih lanjut di komputermu sendiri, ikuti langkah-langkah berikut:

1. **Clone repositori ini**
   ```bash
   git clone [https://github.com/MeowAce/eco-track-dashboard.git](https://github.com/MeowAce/eco-track-dashboard.git)
   ```

2. **Masuk ke dalam direktori proyek**
    ```bash
    cd eco-track-dashboard
    ```

3. **Install dependensi**
    ```bash
    npm install
    ```

4. **Jalankan server pengembangan (Development Server)**
    ```bash
    npm run dev
    ```

5. **Buka http://localhost:5173 di browser kamu**

🤝 Kontribusi
Ini adalah proyek portofolio pribadi. Namun, jika kamu memiliki ide untuk peningkatan fitur (seperti gamifikasi, export PDF, atau Dark Mode), jangan ragu untuk melakukan fork repositori ini dan membuat Pull Request!
---
Dibuat dengan 💚 oleh MeowAce | 2026
