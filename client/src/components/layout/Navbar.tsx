import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpDown,
  BookOpen,
  BookPlus,
  ChevronDown,
  Layers,
  LogOut,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { ViewTab } from '../../types/library';

interface NavbarProps {
  activeTab: ViewTab;
  onSelectTab: (tab: ViewTab) => void;
  counts: {
    all: number;
    unread: number;
    reading: number;
  };
  searchQuery: string;
  onSearchChange: (value: string) => void;
  isReorderMode: boolean;
  isDeleteMode: boolean;
  onOpenAddBook: () => void;
  onToggleReorderMode: () => void;
  onToggleDeleteMode: () => void;
  onOpenShelfManager: () => void;
  onLogout: () => void;
}

export function Navbar({
  activeTab,
  onSelectTab,
  counts,
  searchQuery,
  onSearchChange,
  isReorderMode,
  isDeleteMode,
  onOpenAddBook,
  onToggleReorderMode,
  onToggleDeleteMode,
  onOpenShelfManager,
  onLogout,
}: NavbarProps) {
  const [bookMenuOpen, setBookMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setBookMenuOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setBookMenuOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const navItems: { id: ViewTab; label: string; count: number }[] = [
    { id: 'all', label: 'Semua Rak', count: counts.all },
    { id: 'reading-list', label: 'Reading List', count: counts.unread },
    { id: 'currently-reading', label: 'Sedang Dibaca', count: counts.reading },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/92 backdrop-blur-md border-b border-black/12">
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 py-3.5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        {/* Left: Brand & Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 shrink-0">
          <button
            type="button"
            onClick={() => onSelectTab('all')}
            className="text-left cursor-pointer group whitespace-nowrap"
          >
            <span className="text-sm font-medium tracking-[0.14em] uppercase text-[#111111]">
              book corner
            </span>
          </button>

          <nav aria-label="Navigasi rak buku" className="flex flex-wrap items-center gap-1 md:gap-3">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={isReorderMode && item.id !== 'all'}
                  onClick={() => onSelectTab(item.id)}
                  className={`px-2 py-1 text-xs tracking-[0.03em] whitespace-nowrap transition-colors cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed ${
                    isActive
                      ? 'text-[#111111] font-medium underline underline-offset-8 decoration-1'
                      : 'text-black/55 hover:text-[#111111]'
                  }`}
                >
                  {item.label}{' '}
                  <span className="font-mono-meta text-[10px] text-black/45">
                    [{String(item.count).padStart(2, '0')}]
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Right: Search Bar + Kelola Rak + Kelola Buku Dropdown + Logout */}
        <div className="flex flex-wrap items-center justify-end gap-2 lg:flex-nowrap">
          {/* Search Bar (Spec #7) */}
          <div className="relative flex-1 min-w-[180px] sm:w-52 sm:flex-none">
            <Search className="w-3.5 h-3.5 text-black/45 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              disabled={isReorderMode}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={
                isReorderMode ? 'Pencarian nonaktif saat susun...' : 'Cari judul, penulis, rak...'
              }
              className="w-full border border-black/15 pl-8 pr-7 py-1.5 text-xs bg-white placeholder:text-black/40 focus:outline-none focus:border-black disabled:bg-black/[0.03] disabled:cursor-not-allowed transition-colors"
            />
            {searchQuery && !isReorderMode && (
              <button
                type="button"
                aria-label="Hapus pencarian"
                onClick={() => onSearchChange('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-black/45 hover:text-black cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={onOpenShelfManager}
            className="inline-flex items-center gap-1.5 border border-black/20 px-3 py-1.5 text-[11px] uppercase tracking-[0.08em] whitespace-nowrap hover:border-black transition-colors cursor-pointer"
          >
            <Layers className="w-3.5 h-3.5 stroke-[1.5]" />
            <span>Kelola Rak</span>
          </button>

          {/* Kelola Buku Dropdown (Tambah Buku, Ubah Susunan Buku, Hapus Buku) */}
          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setBookMenuOpen((prev) => !prev)}
              aria-expanded={bookMenuOpen}
              className="inline-flex items-center gap-1.5 bg-[#111111] text-white px-3.5 py-1.5 text-[11px] uppercase tracking-[0.08em] whitespace-nowrap hover:bg-black/85 transition-colors cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5 stroke-[1.5]" />
              <span>Kelola Buku</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${
                  bookMenuOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {bookMenuOpen && (
              <div className="absolute right-0 mt-1.5 w-56 bg-white border border-black/20 shadow-sm py-1 z-50">
                <button
                  type="button"
                  onClick={() => {
                    setBookMenuOpen(false);
                    onOpenAddBook();
                  }}
                  className="w-full px-3.5 py-2.5 text-left text-xs flex items-center gap-2.5 hover:bg-black/[0.04] transition-colors cursor-pointer"
                >
                  <BookPlus className="w-3.5 h-3.5 stroke-[1.5]" />
                  <span>Tambah Buku</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setBookMenuOpen(false);
                    onToggleReorderMode();
                  }}
                  className={`w-full px-3.5 py-2.5 text-left text-xs flex items-center justify-between gap-2.5 hover:bg-black/[0.04] transition-colors cursor-pointer ${
                    isReorderMode ? 'bg-black/[0.05] font-medium' : ''
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <ArrowUpDown className="w-3.5 h-3.5 stroke-[1.5]" />
                    <span>{isReorderMode ? 'Selesai Ubah Susunan' : 'Ubah Susunan Buku'}</span>
                  </span>
                  {isReorderMode && (
                    <span className="text-[10px] uppercase tracking-wider text-black/60">
                      Aktif
                    </span>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setBookMenuOpen(false);
                    onToggleDeleteMode();
                  }}
                  className={`w-full px-3.5 py-2.5 text-left text-xs flex items-center justify-between gap-2.5 hover:bg-red-50/70 transition-colors cursor-pointer ${
                    isDeleteMode ? 'bg-red-50 text-red-700 font-medium' : 'text-red-700'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Trash2 className="w-3.5 h-3.5 stroke-[1.5]" />
                    <span>{isDeleteMode ? 'Batal Hapus Buku' : 'Hapus Buku'}</span>
                  </span>
                  {isDeleteMode && (
                    <span className="text-[10px] uppercase tracking-wider">Aktif</span>
                  )}
                </button>
              </div>
            )}
          </div>

          <div className="h-5 w-px bg-black/12 hidden sm:block mx-0.5" />

          <button
            type="button"
            onClick={onLogout}
            title="Logout"
            className="inline-flex items-center gap-1 border border-black/15 px-2.5 py-1.5 text-[11px] uppercase tracking-[0.08em] whitespace-nowrap text-black/70 hover:text-black hover:border-black transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5 stroke-[1.5]" />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </header>
  );
}
