# Draft Kontrak REST API (Referensi untuk Tahap 3–5)

Base URL (rencana pengembangan lokal): `http://localhost:4000/api`

---

## 1. Autentikasi & Sesi Perangkat
| Method | Endpoint | Deskripsi | Catatan |
| :--- | :--- | :--- | :--- |
| `POST` | `/auth/login` | Login user & membuat sesi perangkat | Body: `{ email, password, rememberDevice: boolean }`. Set HttpOnly cookie jika berhasil. |
| `POST` | `/auth/logout` | Logout user & hapus sesi perangkat | Menghapus cookie & record `DeviceSession`. |
| `GET` | `/auth/me` | Cek sesi aktif saat halaman dibuka | Dipanggil otomatis saat aplikasi dimuat agar perangkat yang sama tidak perlu login ulang. |

---

## 2. Rak Buku (*Shelves*)
| Method | Endpoint | Deskripsi | Catatan |
| :--- | :--- | :--- | :--- |
| `GET` | `/shelves` | Ambil semua rak milik user beserta daftar buku | Diurutkan berdasarkan `orderIndex`. |
| `POST` | `/shelves` | Tambah rak baru | Body: `{ name, description? }` |
| `PATCH` | `/shelves/:id` | Ubah nama/deskripsi/urutan rak | Body: `{ name?, description?, orderIndex? }` |
| `DELETE` | `/shelves/:id` | Hapus rak buku | Query/Body opsional: `moveToShelfId` atau hapus beserta isinya. |

---

## 3. Buku (*Books*)
| Method | Endpoint | Deskripsi | Catatan |
| :--- | :--- | :--- | :--- |
| `GET` | `/books` | Ambil koleksi buku dengan filter opsional | Query: `?status=FINISHED&minRating=4&sort=newest&shelfId=...&q=...` |
| `POST` | `/books` | Tambah buku baru | Validasi kondisional: `FINISHED` -> `rating` (1-5) & `review`; `READING` -> `currentPage`. |
| `PATCH` | `/books/:id` | Ubah informasi buku | Dapat mengubah judul, penulis, deskripsi, rak, atau detail progres. |
| `PATCH` | `/books/:id/status` | Ubah status baca cepat dari Detail Buku | Body: `{ status, currentPage?, rating?, review? }` |
| `PATCH` | `/books/reorder` | Simpan susunan drag & drop buku antar/dalam rak | Body: `{ updates: [{ id, shelfId, orderIndex }] }` |
| `DELETE` | `/books/bulk` | Hapus beberapa buku sekaligus setelah konfirmasi | Body: `{ ids: string[] }` |
