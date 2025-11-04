# 🏥 PosyaCare - Aplikasi Manajemen Data Posyandu

<div align="center">
  <img src="./assets/images/icon.png" alt="PosyaCare Logo" width="120" height="120">
  
  [![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactnative.dev/)
  [![Expo](https://img.shields.io/badge/Expo-1B1F23?style=for-the-badge&logo=expo&logoColor=white)](https://expo.dev/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
  
  **Aplikasi mobile untuk manajemen data kesehatan masyarakat di Posyandu**
</div>

---

## 📋 Daftar Isi

- [Tentang Aplikasi](#-tentang-aplikasi)
- [Fitur Utama](#-fitur-utama)
- [Teknologi](#-teknologi)
- [Persyaratan Sistem](#-persyaratan-sistem)
- [Cara Instalasi](#-cara-instalasi)
- [Cara Menjalankan](#-cara-menjalankan)
- [Panduan Penggunaan](#-panduan-penggunaan)
- [Struktur Proyek](#-struktur-proyek)
- [Screenshots](#-screenshots)
- [Kontribusi](#-kontribusi)

---

## 🎯 Tentang Aplikasi

**PosyaCare** adalah aplikasi mobile yang dirancang untuk membantu petugas kesehatan di Posyandu dalam mengelola data kesehatan masyarakat. Aplikasi ini memungkinkan pencatatan, pemantauan, dan pengelolaan data untuk tiga kategori utama: **Bayi/Balita**, **Ibu Hamil**, dan **Lansia**.

### 🎯 Tujuan Aplikasi
- Digitalisasi pencatatan data kesehatan di Posyandu
- Mempermudah petugas dalam mengelola data pasien
- Menyediakan dashboard untuk monitoring statistik kesehatan
- Meningkatkan efisiensi pelayanan kesehatan masyarakat

---

## ✨ Fitur Utama

### 📊 **Dashboard Utama**
- **Statistik Real-time**: Total data per kategori
- **Quick Actions**: Tombol cepat untuk menambah data
- **Recent Activities**: Aktivitas terbaru
- **Modern UI**: Design dengan glassmorphism dan gradients

### 👶 **Manajemen Data Bayi/Balita**
- **Form Input Lengkap**: Data pribadi, orang tua, alamat
- **Data Timbangan**: Pencatatan berat, tinggi, lingkar kepala
- **Riwayat Pertumbuhan**: Tracking perkembangan bayi
- **Kalkulasi Usia**: Otomatis menghitung usia dari tanggal lahir

### 🤱 **Manajemen Data Ibu Hamil**
- **Data Kehamilan**: Usia kehamilan, perkiraan lahir
- **Countdown Melahirkan**: Kalkulasi otomatis hari menuju persalinan
- **Riwayat Kehamilan**: Normal, caesar, keguguran, atau pertama
- **Data Kesehatan**: Kondisi saat ini dan catatan medis

### 👴 **Manajemen Data Lansia**
- **Profil Lengkap**: Data pribadi dan kesehatan
- **Kontak Keluarga**: Informasi kontak darurat
- **Riwayat Penyakit**: Catatan kondisi kesehatan
- **Hubungan Keluarga**: Mapping relasi dengan keluarga

### 📱 **Fitur Tambahan**
- **Date Picker Modern**: Dropdown hari/bulan/tahun
- **Form Validation**: Validasi input real-time
- **Dark/Light Theme**: Automatic theme switching
- **Data Persistence**: Penyimpanan lokal dengan AsyncStorage
- **Search & Filter**: Pencarian dan filter data
- **Export Data**: Kemampuan ekspor data (coming soon)

---

## 🛠 Teknologi

### **Frontend Framework**
- **React Native** v0.81.5 - Framework mobile cross-platform
- **Expo** v54.0.20 - Development platform dan toolchain
- **Expo Router** v6.0.13 - File-based routing system

### **Development Tools**
- **TypeScript** v5.9.2 - Type safety dan developer experience
- **ESLint** v9.25.0 - Code linting dan formatting

### **UI Components & Styling**
- **Expo Linear Gradient** - Gradient backgrounds
- **Expo Symbols** - Modern icon system
- **React Native Reanimated** - Smooth animations
- **Custom Components** - Reusable form dan UI components

### **State Management & Storage**
- **AsyncStorage** - Local data persistence
- **React Hooks** - State management
- **Context API** - Theme management

### **Navigation & UX**
- **React Navigation** - Stack dan tab navigation
- **Expo Haptics** - Tactile feedback
- **Gesture Handler** - Touch gestures

---

## 📋 Persyaratan Sistem

### **Development Environment**
- **Node.js** v18.0.0 atau lebih baru
- **npm** v8.0.0 atau yarn v1.22.0
- **Git** untuk version control

### **Mobile Development**
- **Expo CLI** atau **Expo Go** app
- **Android Studio** (untuk Android development)
- **Xcode** (untuk iOS development - macOS only)

### **Device Requirements**
- **Android** v6.0 (API 23) atau lebih baru
- **iOS** v11.0 atau lebih baru
- **Web Browser** modern untuk web version

---

## 🚀 Cara Instalasi

### 1. **Clone Repository**
```bash
git clone https://github.com/yourusername/posyacare1.git
cd posyacare1
```

### 2. **Install Dependencies**
```bash
# Menggunakan npm
npm install

# Atau menggunakan yarn
yarn install
```

### 3. **Install Expo CLI (jika belum ada)**
```bash
npm install -g @expo/cli
```

---

## 🎮 Cara Menjalankan

### **Development Mode**

#### **Menjalankan di semua platform:**
```bash
npm start
# atau
expo start
```

#### **Platform-specific commands:**
```bash
# Android
npm run android
# atau
expo start --android

# iOS
npm run ios
# atau  
expo start --ios

# Web
npm run web
# atau
expo start --web
```

### **Menjalankan di Device**

1. **Install Expo Go** di smartphone:
   - [Android - Google Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)
   - [iOS - App Store](https://apps.apple.com/app/expo-go/id982107779)

2. **Scan QR Code** yang muncul di terminal/browser

3. **Aplikasi akan terbuka** di Expo Go

### **Production Build**
```bash
# Build untuk Android
expo build:android

# Build untuk iOS
expo build:ios

# Build untuk Web
expo build:web
```

---

## 📖 Panduan Penggunaan

### **🏠 Dashboard**
1. **Lihat Statistik**: Dashboard menampilkan total data per kategori
2. **Quick Actions**: Tap tombol kategori untuk menambah data baru
3. **Recent Activities**: Scroll untuk melihat aktivitas terbaru

### **➕ Menambah Data**

#### **Data Bayi:**
1. Tap "Tambah Bayi" di dashboard atau tab Data
2. Isi form lengkap: nama, tanggal lahir, data orang tua
3. Isi alamat lengkap dan informasi tambahan
4. Tap "Simpan" untuk menyimpan data

#### **Data Ibu Hamil:**
1. Tap "Tambah Ibu Hamil"
2. Isi data pribadi dan kehamilan
3. Pilih perkiraan tanggal melahirkan menggunakan date picker
4. Isi riwayat kehamilan dan kondisi kesehatan
5. Simpan data

#### **Data Lansia:**
1. Tap "Tambah Lansia"
2. Isi data pribadi dan tanggal lahir
3. Masukkan informasi kontak keluarga
4. Isi riwayat kesehatan dan catatan
5. Simpan data

### **📊 Melihat Data**
1. **Buka Tab "Data"** di bottom navigation
2. **Pilih Kategori** menggunakan tab di atas
3. **Tap item** untuk melihat detail lengkap
4. **Edit/Hapus** data melalui tombol di detail

### **📈 Data Timbangan (Khusus Bayi)**
1. Buka detail data bayi
2. Tap "Tambah Data Timbangan"
3. Isi tanggal, berat, tinggi, lingkar kepala
4. Tambahkan catatan petugas
5. Simpan untuk tracking pertumbuhan

---

## 📁 Struktur Proyek

```
posyacare1/
├── app/                          # Screen components (Expo Router)
│   ├── (tabs)/                   # Tab navigation screens
│   │   ├── index.tsx            # Dashboard utama
│   │   └── explore.tsx          # Halaman data dan eksplorasi
│   ├── add-baby.tsx             # Form tambah data bayi
│   ├── add-elderly.tsx          # Form tambah data lansia
│   ├── add-pregnant-mother.tsx  # Form tambah data ibu hamil
│   ├── detail-baby/[id].tsx     # Detail data bayi
│   ├── detail-elderly/[id].tsx  # Detail data lansia
│   ├── detail-pregnant-mother/[id].tsx # Detail data ibu hamil
│   ├── edit-baby/[id].tsx       # Edit data bayi
│   ├── edit-elderly/[id].tsx    # Edit data lansia
│   ├── edit-pregnant-mother/[id].tsx # Edit data ibu hamil
│   ├── add-weighing/[babyId].tsx # Form data timbangan
│   └── weighing-history/[babyId].tsx # Riwayat timbangan
├── components/                   # Reusable components
│   ├── form-components.tsx      # Form input components
│   ├── form-date-picker.tsx     # Custom date picker
│   ├── form-picker.tsx          # Dropdown picker
│   ├── dashboard-card.tsx       # Dashboard statistics cards
│   ├── detail-item.tsx          # Detail view components
│   ├── glassmorphism-card.tsx   # Modern card component
│   └── ui/                      # UI primitives
├── constants/                    # App constants
│   ├── AppTheme.ts              # Theme dan styling
│   └── theme.ts                 # Color scheme
├── services/                     # Data services
│   └── dataService.ts           # AsyncStorage data management
├── hooks/                        # Custom hooks
│   ├── use-color-scheme.ts      # Theme detection
│   └── use-theme-color.ts       # Theme color hook
├── assets/                       # Static assets
│   └── images/                  # App icons dan images
├── package.json                  # Dependencies
├── app.json                     # Expo configuration
├── tsconfig.json                # TypeScript configuration
└── README.md                    # Dokumentasi proyek
```

---

## 📱 Screenshots

### Dashboard
- Modern glassmorphism design
- Real-time statistics
- Quick action buttons
- Recent activities feed

### Forms
- Clean, intuitive form design
- Custom date picker with dropdowns
- Real-time validation
- Responsive layout

### Data Management
- Categorized data tabs
- Detailed view for each entry
- Edit and delete functionality
- Search and filter capabilities

---

## 🔧 Development Commands

```bash
# Menjalankan linter
npm run lint

# Reset project (clean cache)
npm run reset-project

# TypeScript type checking
npx tsc --noEmit

# Clear Expo cache
expo start --clear
```

---

## 🤝 Kontribusi

Kami menyambut kontribusi dari komunitas! Berikut cara berkontribusi:

### **Melaporkan Bug**
1. Buka [Issues](https://github.com/yourusername/posyacare1/issues)
2. Gunakan template bug report
3. Sertakan screenshot dan langkah reproduksi

### **Request Fitur**
1. Buka [Issues](https://github.com/yourusername/posyacare1/issues)
2. Gunakan template feature request
3. Jelaskan use case dan manfaat fitur

### **Pull Request**
1. Fork repository
2. Buat feature branch: `git checkout -b feature/AmazingFeature`
3. Commit changes: `git commit -m 'Add some AmazingFeature'`
4. Push ke branch: `git push origin feature/AmazingFeature`
5. Buka Pull Request

---

## 📄 Lisensi

Proyek ini dilisensikan under [MIT License](LICENSE) - lihat file LICENSE untuk detail.

---

## 📞 Kontak & Support

- **Email**: [your.email@example.com](mailto:your.email@example.com)
- **GitHub**: [@yourusername](https://github.com/yourusername)
- **LinkedIn**: [Your LinkedIn](https://linkedin.com/in/yourprofile)

---

## 🙏 Acknowledgments

- **Expo Team** untuk platform development yang luar biasa
- **React Native Community** untuk ekosistem yang kaya
- **Healthcare Workers** yang menginspirasi pembuatan aplikasi ini
- **Open Source Contributors** yang membuat libraries yang kami gunakan

---

<div align="center">
  <h3>🌟 Jika proyek ini membantu, berikan ⭐ di repository ini!</h3>
  
  **Dibuat dengan ❤️ untuk kesehatan masyarakat Indonesia**
</div>