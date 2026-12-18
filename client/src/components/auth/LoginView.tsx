import { FormEvent, useState } from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';

interface LoginViewProps {
  onLogin: (name: string, email: string, rememberDevice: boolean) => void;
}

export function LoginView({ onLogin }: LoginViewProps) {
  const [name, setName] = useState('Pembaca Studio');
  const [email, setEmail] = useState('reader@bookcorner.local');
  const [password, setPassword] = useState('demo1234');
  const [rememberDevice, setRememberDevice] = useState(true);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onLogin(name, email, rememberDevice);
  };

  return (
    <div className="min-h-screen bg-white text-[#111111] flex flex-col justify-between px-6 py-8 md:px-12 md:py-10">
      {/* Minimal Header */}
      <header className="flex items-center justify-between border-b border-black/12 pb-5">
        <div className="flex items-center gap-3">
          <BookOpen className="w-4 h-4 stroke-[1.5]" />
          <span className="text-sm tracking-[0.14em] uppercase font-medium">
            book corner
          </span>
        </div>
        <span className="font-mono-meta text-[11px] uppercase tracking-[0.12em] text-black/55">
          Prototype · Tahap 1
        </span>
      </header>

      {/* Center Editorial Login Card */}
      <main className="w-full max-w-md mx-auto my-12">
        <p className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-black/55 mb-3">
          Personal Physical Library
        </p>
        <h1 className="font-editorial text-4xl md:text-5xl font-normal tracking-tight leading-[1.08] mb-4">
          Masuk ke Ruang Baca Anda
        </h1>
        <p className="text-sm text-black/60 leading-relaxed mb-8">
          Kelola rak buku fisik, progres halaman, hingga ulasan bacaan. Aktifkan opsi{' '}
          <span className="text-black font-medium">Ingat perangkat ini</span> agar Anda
          tidak perlu login berulang kali di perangkat yang sama.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block font-mono-meta text-[10px] uppercase tracking-[0.12em] text-black/60 mb-1.5">
              Nama Pembaca
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nama Anda"
              className="w-full border border-black/20 px-3.5 py-2.5 text-sm focus:outline-none focus:border-black transition-colors bg-white"
            />
          </div>

          <div>
            <label className="block font-mono-meta text-[10px] uppercase tracking-[0.12em] text-black/60 mb-1.5">
              Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nama@email.com"
              className="w-full border border-black/20 px-3.5 py-2.5 text-sm focus:outline-none focus:border-black transition-colors bg-white"
            />
          </div>

          <div>
            <label className="block font-mono-meta text-[10px] uppercase tracking-[0.12em] text-black/60 mb-1.5">
              Kata Sandi
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full border border-black/20 px-3.5 py-2.5 text-sm focus:outline-none focus:border-black transition-colors bg-white"
            />
          </div>

          <label className="flex items-start gap-3 pt-1 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={rememberDevice}
              onChange={(e) => setRememberDevice(e.target.checked)}
              className="mt-0.5 w-4 h-4 accent-[#111111]"
            />
            <span className="text-xs text-black/75 leading-relaxed">
              <strong className="font-medium text-black block">
                Ingat perangkat ini (Persistent Session)
              </strong>
              Tetap masuk saat halaman dimuat ulang atau dibuka kembali dari perangkat ini.
            </span>
          </label>

          <button
            type="submit"
            className="w-full bg-[#111111] text-white py-3 px-5 text-xs uppercase tracking-[0.14em] font-medium flex items-center justify-center gap-2 hover:bg-black/85 transition-colors cursor-pointer"
          >
            <span>Masuk ke Rak Buku</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </form>
      </main>

      {/* Footer note */}
      <footer className="border-t border-black/12 pt-5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-black/50">
        <span>Inspirasi Visual: time&amp;space Book Corner</span>
        <span>Mode Prototype — Autentikasi nyata (HttpOnly Cookie) disiapkan di Tahap 4</span>
      </footer>
    </div>
  );
}
