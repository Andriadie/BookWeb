# 📚 Modul Panduan Lengkap Pembuatan Sistem Pengelolaan Bacaan Buku Fisik (*Book Corner*)

Dokumen ini adalah **modul panduan utama** untuk membangun sistem berbasis web pengelola koleksi dan progres bacaan buku fisik secara **bertahap (step-by-step)** — mulai dari perancangan UI/UX prototype hingga integrasi backend, database, dan autentikasi perangkat persisten.

---

## 1. Gambaran Umum & Konsep Sistem

### 1.1 Tujuan Sistem
Membantu pemilik buku fisik mengelola koleksi pribadinya secara digital dengan nuansa visual layaknya rak buku nyata:
- Melihat keseluruhan koleksi buku fisik yang tersusun rapi dalam **rak-rak berdasarkan genre/kategori**.
- Melacak status bacaan tiap buku (**Belum Dibaca / Reading List**, **Sedang Dibaca** lengkap dengan nomor halaman, dan **Selesai Dibaca** lengkap dengan rating & ulasan).
- Mengatur rak buku (tambah, ubah, hapus rak), menyusun ulang posisi buku lintas rak (*drag & drop*), mencari buku dengan cepat, dan menghapus beberapa buku sekaligus dengan konfirmasi aman.
- Mengakses aplikasi dari perangkat yang sama tanpa harus login berulang kali (*persistent device session*).

### 1.2 Referensi Desain UI/UX (`timeand-space.co/bookcorner`)
Berdasarkan inspeksi desain terhadap referensi **Book Corner — time&space**, karakter visual yang diadaptasi adalah **Gallery Minimalist Editorial**:
- **Palet Warna Utama**:
  - Latar kanvas putih bersih (`#FFFFFF`) & permukaan lembut (`#F7F7F5`).
  - Teks utama hitam tajam (`#111111`) dan teks sekunder muted (`rgba(17, 17, 17, 0.58)`).
  - Garis pemisah (*hairline border*) tipis (`rgba(17, 17, 17, 0.12)`).
  - Warna aksen datang secara alami dari **punggung buku (*spine*) dan sampul (*cover*)** tiap buku fisik.
- **Interaksi Khas Rak Buku (*Spine-to-Open Shelf*)**:
  - Di kondisi awal (*closed state*), buku berdiri tegak di atas garis rak horizontal menampilkan **punggung buku (spine)** dengan tinggi dan ketebalan yang bervariasi agar terasa organik seperti rak fisik.
  - Saat sebuah buku ditekan/dipilih (*open state*), buku tersebut **melebar secara halus ke samping langsung di atas raknya** (*inline horizontal expansion*) untuk menampilkan **sampul depan**, **deskripsi**, **status baca**, **rating/ulasan atau progress halaman**, serta tombol ubah informasi & ubah status.
- **Tipografi & Hierarki**:
  - Judul editorial yang bersih, label metadata huruf kapital kecil dengan *letter-spacing* lebar (`0.08em`), dan penghitung koleksi bergaya kurung siku (`[04]`).

---

## 2. Arsitektur Teknologi (*Tech Stack*)

Pemilihan teknologi dirancang agar ringan, modern, aman tipe data (*type-safe*), dan mudah dikembangkan bertahap tanpa perlu menulis ulang kode dari awal.

### 2.1 Frontend (`client/`) — Aktif mulai Tahap 1
| Teknologi | Peran | Alasan Pemilihan |
| :--- | :--- | :--- |
| **React 19 + TypeScript** | UI Library & Type Safety | Komponen modular, state interaktif mulus, dan tipe data (`Book`, `Shelf`, `FilterState`) terjaga konsisten hingga ke backend. |
| **Vite** | Build Tool & Dev Server | Waktu start & HMR sangat cepat (<1 detik) untuk iterasi UI prototype. |
| **Tailwind CSS v4 + Custom CSS** | Styling & Animasi Rak | Memudahkan layout responsif sekaligus mendukung CSS custom properties untuk animasi ekspansi spine-to-cover ala *Book Corner*. |
| **Lucide React** | Ikonografi | Ikon garis tipis (*stroke 1.5px*) yang selaras dengan estetika minimalis editorial. |
| **HTML5 Drag & Drop API** *(Tahap 1)* / `@dnd-kit` *(opsional Tahap 2)* | Susun Ulang Buku | Ringan tanpa ketergantungan berat untuk memindahkan buku antar rak. |

### 2.2 Backend & Database (`server/`) — Dibangun pada Tahap 3–5
| Teknologi | Peran | Alasan Pemilihan |
| :--- | :--- | :--- |
| **Node.js + Express / Fastify (TypeScript)** | REST API Server | Satu bahasa (TypeScript) dengan frontend sehingga model data dan validasi mudah disinkronkan. |
| **Prisma ORM** | Database Access & Migration | Skema database deklaratif (`schema.prisma`), migrasi rapi, dan query aman dari SQL injection. |
| **SQLite** *(dev)* -> **PostgreSQL** *(prod)* | Database Relasional | SQLite nol-konfigurasi untuk pengembangan lokal bertahap; siap naik kelas ke PostgreSQL saat deploy. |
| **JWT + HttpOnly Cookie / Refresh Token** | Autentikasi Persisten | Memenuhi syarat *"perangkat yang sama tidak perlu login berulang kali"* secara aman tanpa menyimpan password mentah. |
| **Zod** | Validasi Input | Memastikan payload API (seperti rating wajib jika status selesai, halaman wajib jika sedang dibaca) valid di sisi server. |

---

## 3. Arsitektur Folder Proyek

```text
d:\WebBook\System\
├── README.md                          # Panduan singkat menjalankan proyek
├── docs/
│   ├── MODUL-PANDUAN-SISTEM.md        # Dokumen panduan lengkap ini
│   └── API-CONTRACT-DRAFT.md          # Rancangan endpoint API untuk Tahap 3-5
├── client/                            # [Frontend] React + Vite + TypeScript
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   └── src/
│       ├── main.tsx                   # Entry point React
│       ├── App.tsx                    # Root aplikasi & routing view (All, Reading List, Sedang Dibaca)
│       ├── index.css                  # Design tokens, tipografi, animasi spine & rak
│       ├── types/
│       │   └── library.ts             # Kontrak tipe data: Book, Shelf, UserSession, FilterState
│       ├── data/
│       │   └── mockLibrary.ts         # Data dummy buku & rak untuk Prototype Tahap 1
│       ├── hooks/
│       │   └── useLibraryPrototype.ts # State management prototype (akan bermigrasi ke API di Tahap 5)
│       └── components/
│           ├── layout/Navbar.tsx      # Navbar atas (tab menu, search bar, aksi, logout)
│           ├── auth/LoginView.tsx     # Halaman login + opsi perangkat persisten
│           ├── shelf/
│           │   ├── FilterBar.tsx      # Filter rating, terbaru, selesai, filter rak + lock saat reorder
│           │   ├── BookshelfRow.tsx   # Satu baris rak horizontal + zona drop drag & drop
│           │   └── BookSpineCard.tsx  # Punggung buku -> ekspansi kartu detail & tombol status
│           └── modals/
│               ├── BookFormModal.tsx  # Form Tambah & Ubah Buku (kondisional status)
│               ├── ShelfModal.tsx     # Form Tambah, Ubah, Hapus Rak Buku
│               └── DeleteConfirmModal.tsx # Pop-up konfirmasi hapus multi-buku
└── server/                            # [Backend - Tahap 3+] Struktur siap pakai (belum diisi logika)
    ├── README.md
    ├── prisma/                        # Rencana skema database
    └── src/
        ├── config/                    # Konfigurasi environment & session cookie
        ├── controllers/               # Handler HTTP request/response
        ├── middlewares/               # Proteksi auth & validasi request
        ├── routes/                    # Definisi route API
        └── services/                  # Logika bisnis & akses database
```

---

## 4. Pemetaan 12 Fitur Spesifikasi ke Arsitektur

| No | Fitur dari Spesifikasi | Implementasi di Prototype (Tahap 1) | Rencana Sistem Penuh (Tahap 3–5) |
| :-: | :--- | :--- | :--- |
| **1** | **Login** (perangkat sama tidak perlu login berulang kali) | Form login simulasi + toggle *"Ingat perangkat ini"* tersimpan di `localStorage` | Verifikasi email/password (`bcrypt`), token sesi persisten di **HttpOnly Cookie** (`maxAge` panjang + refresh token) |
| **2** | **Logout** | Tombol Logout di Navbar menghapus sesi dan mengembalikan ke layar Login | Endpoint `POST /api/auth/logout` menghapus cookie & mencabut sesi perangkat di database |
| **3** | **Navbar di Atas** | Sticky top navbar: Brand, Tab Tampilan, Search Bar, Tambah Buku, Kelola Rak, Logout | Sama, ditambah indikator sinkronisasi akun |
| **4** | **Tampilan Buku Keseluruhan per Rak Genre + Filter** | Rak bertumpuk per genre + filter (Rating min, Urutkan terbaru, Hanya selesai dibaca, Filter rak tertentu) | Query filter bisa dijalankan di client atau via query parameter API |
| **4.1** | **Tampilan Detail Buku** | Klik punggung buku -> panel terbuka inline menampilkan judul, penulis, deskripsi, rating/ulasan/halaman, dan tombol status cepat (`Belum`, `Sedang`, `Selesai`) | Sama, ditambah tombol status cepat melakukan `PATCH /api/books/:id/status` |
| **5** | **Rak Reading List** (belum dibaca) | Tab khusus memfilter buku berstatus `unread` per rak atau gabungan | View terfilter dari koleksi user |
| **6** | **Rak Sedang Dibaca** | Tab khusus memfilter buku berstatus `reading` lengkap dengan indikator halaman (`Hal. X`) | Sama, ditambah update cepat progress halaman |
| **7** | **Search Bar** | Pencarian real-time berdasarkan judul buku, penulis, deskripsi, atau nama rak | Sama + dukungan pencarian database (`ILIKE` / full-text) |
| **8** | **Tambah, Ubah, Hapus Rak Buku** | Modal Kelola Rak: tambah rak baru, ubah nama rak, hapus rak (dengan proteksi/opsi pemindahan buku) | Endpoint `POST/PATCH/DELETE /api/shelves` |
| **9** | **Tambah Buku** | Modal form dengan field dinamis: jika `Selesai` muncul Rating + Ulasan; jika `Sedang` muncul Halaman ke-; pilih rak tujuan & gaya warna punggung | Endpoint `POST /api/books` + upload gambar sampul/spine (opsional) |
| **10** | **Ubah Informasi Buku** | Tombol *"Ubah Info"* di panel detail buku membuka modal edit terisi data buku + tombol ubah status | Endpoint `PATCH /api/books/:id` |
| **11** | **Ubah Susunan Buku (Drag & Drop)** | Toggle mode *"Ubah Susunan"*: **filter otomatis dinonaktifkan & dikunci** sesuai aturan spesifikasi, buku bisa di-drag antar rak maupun diurutkan dalam rak | Endpoint `PATCH /api/books/reorder` menyimpan `shelfId` dan `orderIndex` baru ke DB |
| **12** | **Hapus Buku (Multi-pilih + Pop-up Konfirmasi)** | Toggle mode *"Hapus Buku"*: checkbox muncul pada buku untuk memilih beberapa buku sekaligus, klik Hapus memunculkan **Pop-up Konfirmasi** daftar buku yang akan dihapus | Endpoint `DELETE /api/books/bulk` dengan transaksi database |

---

## 5. Rancangan Model Data & Skema Database (Untuk Tahap 3)

Berikut struktur entitas utama yang sudah diterapkan di TypeScript (`client/src/types/library.ts`) dan siap diterjemahkan ke `prisma/schema.prisma`:

```prisma
enum ReadingStatus {
  UNREAD   // Belum dibaca (Reading List)
  READING  // Sedang dibaca
  FINISHED // Selesai dibaca
}

model User {
  id           String          @id @default(cuid())
  name         String
  email        String          @unique
  passwordHash String
  shelves      Shelf[]
  books        Book[]
  sessions     DeviceSession[]
  createdAt    DateTime        @default(now())
}

model DeviceSession {
  id           String   @id @default(cuid())
  userId       String
  user         User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  tokenHash    String   @unique
  deviceLabel  String?
  expiresAt    DateTime
  createdAt    DateTime @default(now())
}

model Shelf {
  id          String   @id @default(cuid())
  userId      String
  user        User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  name        String
  description String?
  orderIndex  Int      @default(0)
  books       Book[]
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

model Book {
  id          String        @id @default(cuid())
  userId      String
  user        User          @relation(fields: [userId], references: [id], onDelete: Cascade)
  shelfId     String
  shelf       Shelf         @relation(fields: [shelfId], references: [id], onDelete: Cascade)
  title       String
  author      String
  description String
  status      ReadingStatus @default(UNREAD)
  rating      Int?          // 1-5, aktif saat status FINISHED
  review      String?       // Ulasan, aktif saat status FINISHED
  currentPage Int?          // Halaman saat ini, aktif saat status READING
  totalPages  Int?          // Opsional untuk rasio progress baca
  spineColor  String        @default("#1c1c1c")
  spineText   String        @default("#ffffff")
  coverColor  String        @default("#f2f2f2")
  coverUrl    String?       // Opsional upload sampul
  orderIndex  Int           @default(0)
  createdAt   DateTime      @default(now())
  updatedAt   DateTime      @updatedAt
}
```

---

## 6. Alur Pembuatan Bertahap (*Development Roadmap*)

Agar pengerjaan terstruktur, setiap tahap memiliki target selesai (*Definition of Done*) yang jelas sebelum lanjut ke tahap berikutnya:

### Tahap 1: Arsitektur Awal & Prototype UI/UX *(Tahap Saat Ini)*
- **Fokus**: Membentuk struktur folder proyek, menyusun modul panduan ini, dan membangun **prototype tampilan interaktif** menggunakan data dummy di memori browser.
- **Output**:
  - Struktur folder `docs/`, `client/`, dan kerangka `server/`.
  - Aplikasi prototype berjalan di browser dengan seluruh 12 fitur spesifikasi dapat dicoba secara visual & interaktif.
- **Kriteria Lulus**: Seluruh alur UX (Login -> Jelajah Rak Spine-to-Open -> Filter -> Reading List -> Sedang Dibaca -> Search -> Kelola Rak -> Tambah/Ubah Buku -> Drag & Drop Reorder dengan Filter Nonaktif -> Multi-Select Hapus dengan Pop-up Konfirmasi) berjalan mulus dan responsif.

### Tahap 2: Penyempurnaan UI/UX & Persistensi Lokal Sementara
- **Fokus**: Memperhalus animasi, validasi input yang ketat, fitur upload gambar cover/spine buku lokal (preview URL/base64), serta penyimpanan sementara ke `localStorage` agar data uji tidak hilang saat halaman di-refresh sebelum backend dibuat.
- **Kriteria Lulus**: Pengguna bisa menguji skenario penggunaan nyata (menambah puluhan buku & rak) di browser dengan nyaman.

### Tahap 3: Inisialisasi Backend & Database (`server/`)
- **Fokus**: Setup project Node.js + Express + TypeScript + Prisma ORM + SQLite (atau PostgreSQL).
- **Langkah Teknis**:
  1. `npm init` & instalasi `express`, `cors`, `cookie-parser`, `zod`, `prisma`, `@prisma/client`.
  2. Menulis `prisma/schema.prisma` sesuai Bagian 5 dokumen ini.
  3. Menjalankan `npx prisma migrate dev` untuk membuat tabel database.
  4. Membuat seed data awal.
- **Kriteria Lulus**: Database terbentuk, server hidup di `http://localhost:4000`, dan healthcheck endpoint merespons `200 OK`.

### Tahap 4: Autentikasi & Persistent Device Session
- **Fokus**: Membangun fitur Login & Logout nyata di backend agar **perangkat yang sama tidak perlu login berulang kali**.
- **Mekanisme yang Direkomendasikan**:
  - Saat login berhasil dengan opsi *"Ingat perangkat ini"*, server membuat session token acak di tabel `DeviceSession` (masa berlaku misal 30–90 hari) dan mengirimkannya lewat **HttpOnly Secure Cookie**.
  - Saat web dibuka kembali, frontend langsung memanggil `GET /api/auth/me` (dengan `credentials: 'include'`). Jika cookie masih valid, user langsung masuk ke halaman rak tanpa melihat form login lagi.
  - Saat tombol **Logout** ditekan, cookie dihapus dan baris `DeviceSession` dihapus dari database.

### Tahap 5: Integrasi API Penuh, Drag & Drop Persistence, & Deployment
- **Fokus**: Mengganti hook `useLibraryPrototype` di frontend agar berkomunikasi dengan REST API (`docs/API-CONTRACT-DRAFT.md`).
- **Langkah Teknis**:
  1. Hubungkan CRUD Rak & Buku ke `/api/shelves` dan `/api/books`.
  2. Hubungkan Drag & Drop susunan buku ke `PATCH /api/books/reorder` agar posisi rak & urutan tersimpan permanen.
  3. Hubungkan Multi-delete ke `DELETE /api/books/bulk`.
  4. Tambahkan *optimistic UI update* dan notifikasi error/sukses (*toast*).
  5. Uji end-to-end dan deploy frontend + backend.

---

## 7. Panduan Menjalankan Prototype (Tahap 1)

Masuk ke folder `client` dan jalankan perintah berikut di terminal:

```powershell
cd d:\WebBook\System\client
npm.cmd install
npm.cmd run dev
```

*(Catatan Windows PowerShell: gunakan `npm.cmd` jika kebijakan eksekusi skrip PowerShell memblokir `npm.ps1`.)*
