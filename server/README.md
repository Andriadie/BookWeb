# Backend Workspace (`server/`) — Untuk Tahap 3–5

Folder ini sengaja disiapkan sebagai **kerangka arsitektur berlapis (*layered architecture*)** agar pengembangan sistem dapat dilakukan bertahap tanpa mengubah struktur proyek.

## Peran Setiap Folder (Akan Diisi pada Tahap 3)
- `prisma/` — Skema database (`schema.prisma`) dan file migrasi (User, DeviceSession, Shelf, Book).
- `src/config/` — Konfigurasi environment (`.env`), CORS, dan pengaturan cookie sesi persisten.
- `src/routes/` — Pendaftaran endpoint REST API (`/api/auth`, `/api/shelves`, `/api/books`).
- `src/middlewares/` — Validasi input (`zod`), autentikasi cookie/JWT, dan *error handling* terpusat.
- `src/controllers/` — Menerima request HTTP, memanggil service, dan mengirim response JSON.
- `src/services/` — Logika bisnis dan query database melalui Prisma Client.

Lihat panduan langkah implementasi lengkapnya di `../docs/MODUL-PANDUAN-SISTEM.md` (Bagian 5 & 6).
