import { FormEvent, useEffect, useState } from 'react';
import { Star, X } from 'lucide-react';
import { SPINE_PALETTES } from '../../data/mockLibrary';
import { Book, BookFormPayload, ReadingStatus, Shelf } from '../../types/library';

interface BookFormModalProps {
  isOpen: boolean;
  editingBook: Book | null;
  shelves: Shelf[];
  onClose: () => void;
  onSubmit: (payload: BookFormPayload, editingBookId?: string) => void;
}

export function BookFormModal({
  isOpen,
  editingBook,
  shelves,
  onClose,
  onSubmit,
}: BookFormModalProps) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [description, setDescription] = useState('');
  const [shelfId, setShelfId] = useState('');
  const [status, setStatus] = useState<ReadingStatus>('unread');
  const [rating, setRating] = useState<number>(5);
  const [review, setReview] = useState('');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<string>('');
  const [paletteIdx, setPaletteIdx] = useState(0);

  useEffect(() => {
    if (!isOpen) return;
    if (editingBook) {
      setTitle(editingBook.title);
      setAuthor(editingBook.author);
      setDescription(editingBook.description);
      setShelfId(editingBook.shelfId);
      setStatus(editingBook.status);
      setRating(editingBook.rating ?? 5);
      setReview(editingBook.review ?? '');
      setCurrentPage(editingBook.currentPage ?? 1);
      setTotalPages(editingBook.totalPages ? String(editingBook.totalPages) : '');
      const matchedPalette = SPINE_PALETTES.findIndex(
        (p) => p.spineColor.toLowerCase() === editingBook.spineColor.toLowerCase()
      );
      setPaletteIdx(matchedPalette >= 0 ? matchedPalette : 0);
    } else {
      setTitle('');
      setAuthor('');
      setDescription('');
      setShelfId(shelves[0]?.id ?? '');
      setStatus('unread');
      setRating(5);
      setReview('');
      setCurrentPage(1);
      setTotalPages('');
      setPaletteIdx(0);
    }
  }, [isOpen, editingBook, shelves]);

  if (!isOpen) return null;

  const palette = SPINE_PALETTES[paletteIdx] ?? SPINE_PALETTES[0];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !author.trim() || !shelfId) return;

    onSubmit(
      {
        title,
        author,
        description,
        shelfId,
        status,
        rating: status === 'finished' ? rating : undefined,
        review: status === 'finished' ? review : undefined,
        currentPage: status === 'reading' ? Math.max(1, currentPage) : undefined,
        totalPages:
          status === 'reading' && totalPages.trim() ? Number(totalPages) : undefined,
        spineColor: palette.spineColor,
        spineTextColor: palette.spineTextColor,
        coverColor: palette.coverColor,
        coverAccentColor: palette.coverAccentColor,
      },
      editingBook?.id
    );
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/35 backdrop-blur-[2px] flex items-center justify-center p-4">
      <div
        role="dialog"
        aria-modal="true"
        className="bg-white border border-black/20 w-full max-w-lg max-h-[90vh] overflow-y-auto p-6 md:p-8"
      >
        <div className="flex items-start justify-between border-b border-black/12 pb-4 mb-5">
          <div>
            <p className="font-mono-meta text-[10px] uppercase tracking-[0.12em] text-black/50">
              {editingBook ? 'Ubah Informasi Buku' : 'Tambah Koleksi Baru'}
            </p>
            <h2 className="font-editorial text-2xl font-normal mt-0.5">
              {editingBook ? editingBook.title : 'Identitas Buku Fisik'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal"
            className="text-black/50 hover:text-black cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block font-mono-meta text-[10px] uppercase tracking-[0.1em] text-black/60 mb-1">
              Judul Buku *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Contoh: Filosofi Teras"
              className="w-full border border-black/20 px-3 py-2 text-sm focus:outline-none focus:border-black"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block font-mono-meta text-[10px] uppercase tracking-[0.1em] text-black/60 mb-1">
                Penulis Buku *
              </label>
              <input
                type="text"
                required
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="Contoh: Henry Manampiring"
                className="w-full border border-black/20 px-3 py-2 text-sm focus:outline-none focus:border-black"
              />
            </div>

            <div>
              <label className="block font-mono-meta text-[10px] uppercase tracking-[0.1em] text-black/60 mb-1">
                Letakkan di Rak *
              </label>
              <select
                required
                value={shelfId}
                onChange={(e) => setShelfId(e.target.value)}
                className="w-full border border-black/20 px-3 py-2 text-sm bg-white focus:outline-none focus:border-black"
              >
                {shelves.map((shelf) => (
                  <option key={shelf.id} value={shelf.id}>
                    {shelf.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block font-mono-meta text-[10px] uppercase tracking-[0.1em] text-black/60 mb-1">
              Deskripsi Singkat *
            </label>
            <textarea
              required
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Ringkasan singkat isi buku atau alasan ingin membacanya..."
              className="w-full border border-black/20 px-3 py-2 text-sm focus:outline-none focus:border-black resize-y"
            />
          </div>

          {/* Reading Status Selector (Spec #9 & #10) */}
          <div>
            <label className="block font-mono-meta text-[10px] uppercase tracking-[0.1em] text-black/60 mb-1.5">
              Status Bacaan *
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { value: 'unread' as const, label: 'Belum Dibaca' },
                { value: 'reading' as const, label: 'Sedang Dibaca' },
                { value: 'finished' as const, label: 'Sudah Dibaca' },
              ].map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setStatus(opt.value)}
                  className={`py-2 px-2 text-xs border transition-colors cursor-pointer ${
                    status === opt.value
                      ? 'bg-[#111111] text-white border-[#111111]'
                      : 'bg-white text-black/75 border-black/20 hover:border-black'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Conditional Fields: Status === 'finished' -> Rating & Ulasan */}
          {status === 'finished' && (
            <div className="border border-black/15 bg-[#FAFAF9] p-4 space-y-3">
              <div>
                <label className="block font-mono-meta text-[10px] uppercase tracking-[0.1em] text-black/60 mb-1.5">
                  Rating Bacaan
                </label>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className="p-1 cursor-pointer"
                      aria-label={`Beri ${star} bintang`}
                    >
                      <Star
                        className={`w-5 h-5 ${
                          star <= rating
                            ? 'fill-[#111111] text-[#111111]'
                            : 'text-black/25'
                        }`}
                      />
                    </button>
                  ))}
                  <span className="font-mono-meta text-xs ml-2 text-black/70">
                    {rating} / 5
                  </span>
                </div>
              </div>

              <div>
                <label className="block font-mono-meta text-[10px] uppercase tracking-[0.1em] text-black/60 mb-1">
                  Ulasan / Kesan Bacaan
                </label>
                <textarea
                  rows={2}
                  value={review}
                  onChange={(e) => setReview(e.target.value)}
                  placeholder="Tulis ulasan atau kutipan berkesan dari buku ini..."
                  className="w-full border border-black/20 bg-white px-3 py-2 text-sm focus:outline-none focus:border-black"
                />
              </div>
            </div>
          )}

          {/* Conditional Fields: Status === 'reading' -> Halaman saat ini */}
          {status === 'reading' && (
            <div className="border border-black/15 bg-[#FAFAF9] p-4 grid grid-cols-2 gap-3">
              <div>
                <label className="block font-mono-meta text-[10px] uppercase tracking-[0.1em] text-black/60 mb-1">
                  Sedang Halaman Berapa *
                </label>
                <input
                  type="number"
                  min={1}
                  required
                  value={currentPage}
                  onChange={(e) => setCurrentPage(Number(e.target.value))}
                  className="w-full border border-black/20 bg-white px-3 py-2 text-sm focus:outline-none focus:border-black"
                />
              </div>
              <div>
                <label className="block font-mono-meta text-[10px] uppercase tracking-[0.1em] text-black/60 mb-1">
                  Total Halaman (Opsional)
                </label>
                <input
                  type="number"
                  min={1}
                  value={totalPages}
                  onChange={(e) => setTotalPages(e.target.value)}
                  placeholder="mis. 280"
                  className="w-full border border-black/20 bg-white px-3 py-2 text-sm focus:outline-none focus:border-black"
                />
              </div>
            </div>
          )}

          {/* Aesthetic Spine Color Picker */}
          <div>
            <label className="block font-mono-meta text-[10px] uppercase tracking-[0.1em] text-black/60 mb-1.5">
              Warna Punggung &amp; Sampul di Rak
            </label>
            <div className="flex flex-wrap items-center gap-2">
              {SPINE_PALETTES.map((p, idx) => (
                <button
                  key={p.name}
                  type="button"
                  title={p.name}
                  onClick={() => setPaletteIdx(idx)}
                  style={{ backgroundColor: p.spineColor }}
                  className={`w-7 h-7 border cursor-pointer transition-transform ${
                    paletteIdx === idx
                      ? 'ring-2 ring-black ring-offset-2 scale-105 border-black'
                      : 'border-black/25'
                  }`}
                />
              ))}
              <span className="text-xs text-black/55 ml-1">{palette.name}</span>
            </div>
          </div>

          <div className="pt-3 border-t border-black/12 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="border border-black/20 px-4 py-2 text-xs uppercase tracking-[0.08em] hover:border-black cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              className="bg-[#111111] text-white px-5 py-2 text-xs uppercase tracking-[0.08em] hover:bg-black/85 cursor-pointer"
            >
              {editingBook ? 'Simpan Perubahan' : 'Tambahkan ke Rak'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
