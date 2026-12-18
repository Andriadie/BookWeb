import { CSSProperties, DragEvent } from 'react';
import { Check, GripVertical, Pencil, Star, X } from 'lucide-react';
import { Book, ReadingStatus } from '../../types/library';

interface BookSpineCardProps {
  book: Book;
  shelfName: string;
  isOpen: boolean;
  isReorderMode: boolean;
  isDeleteMode: boolean;
  isSelectedForDelete: boolean;
  onToggleOpen: () => void;
  onToggleSelectDelete: () => void;
  onEditBook: (book: Book) => void;
  onQuickStatusChange: (status: ReadingStatus) => void;
  onDragStartBook: (e: DragEvent<HTMLElement>, bookId: string) => void;
  onDropOnBook: (e: DragEvent<HTMLElement>, targetBookId: string) => void;
}

const STATUS_LABELS: Record<ReadingStatus, string> = {
  unread: 'Belum Dibaca',
  reading: 'Sedang Dibaca',
  finished: 'Selesai',
};

export function BookSpineCard({
  book,
  shelfName,
  isOpen,
  isReorderMode,
  isDeleteMode,
  isSelectedForDelete,
  onToggleOpen,
  onToggleSelectDelete,
  onEditBook,
  onQuickStatusChange,
  onDragStartBook,
  onDropOnBook,
}: BookSpineCardProps) {
  const customStyle = {
    '--spine-w': `${book.spineWidth}px`,
    '--book-h': `${book.bookHeight}px`,
  } as CSSProperties;

  const progressPercent =
    book.status === 'reading' && book.currentPage && book.totalPages
      ? Math.min(100, Math.round((book.currentPage / book.totalPages) * 100))
      : null;

  const handleSpineClick = () => {
    if (isReorderMode) return;
    if (isDeleteMode) {
      onToggleSelectDelete();
      return;
    }
    onToggleOpen();
  };

  return (
    <article
      style={customStyle}
      draggable={isReorderMode}
      onDragStart={(e) => isReorderMode && onDragStartBook(e, book.id)}
      onDragOver={(e) => {
        if (isReorderMode) e.preventDefault();
      }}
      onDrop={(e) => {
        if (isReorderMode) {
          e.stopPropagation();
          onDropOnBook(e, book.id);
        }
      }}
      className={`bc-book ${isOpen && !isReorderMode && !isDeleteMode ? 'is-open' : ''} ${
        isDeleteMode && isSelectedForDelete ? 'ring-2 ring-red-700 ring-offset-2' : ''
      } ${isReorderMode ? 'cursor-grab active:cursor-grabbing' : ''}`}
      aria-expanded={isOpen}
    >
      <div className="bc-book__inner">
        {/* 1. Book Spine (Closed State) */}
        <div
          onClick={handleSpineClick}
          style={{
            backgroundColor: book.spineColor,
            color: book.spineTextColor,
          }}
          className="bc-book__spine group"
          title={`${book.title} — ${book.author}`}
        >
          {/* Top Marker: Status / Delete Checkbox / Drag Handle */}
          <div className="flex flex-col items-center gap-1.5">
            {isDeleteMode ? (
              <span
                className={`w-4 h-4 border flex items-center justify-center ${
                  isSelectedForDelete
                    ? 'bg-red-700 border-red-700 text-white'
                    : 'bg-white/90 border-black/40 text-transparent'
                }`}
              >
                <Check className="w-3 h-3" />
              </span>
            ) : isReorderMode ? (
              <GripVertical className="w-3.5 h-3.5 opacity-75" />
            ) : (
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{
                  backgroundColor:
                    book.status === 'finished'
                      ? '#4ADE80'
                      : book.status === 'reading'
                        ? '#FBBF24'
                        : 'rgba(255,255,255,0.4)',
                  border: '1px solid rgba(0,0,0,0.2)',
                }}
                title={STATUS_LABELS[book.status]}
              />
            )}
          </div>

          {/* Vertical Title */}
          <span className="bc-book__spine-title">{book.title}</span>

          {/* Bottom Micro Indicator */}
          <span className="font-mono-meta text-[9px] tracking-wider opacity-70">
            {book.status === 'finished' && book.rating
              ? `${book.rating}★`
              : book.status === 'reading' && book.currentPage
                ? `P.${book.currentPage}`
                : '•'}
          </span>
        </div>

        {/* 2. Front Cover (Revealed on Click/Open) */}
        <div
          onClick={onToggleOpen}
          style={{ backgroundColor: book.coverColor, color: book.coverAccentColor }}
          className="bc-book__cover-wrapper p-6 flex flex-col justify-between cursor-pointer"
        >
          <div className="flex items-center justify-between border-b border-black/10 pb-2.5">
            <span className="font-mono-meta text-[10px] uppercase tracking-[0.14em] opacity-70">
              {shelfName}
            </span>
            <span className="font-mono-meta text-[10px] uppercase tracking-[0.1em] opacity-70">
              {STATUS_LABELS[book.status]}
            </span>
          </div>

          <div className="my-auto py-4">
            <h3 className="font-editorial text-2xl md:text-[26px] leading-[1.08] font-medium tracking-tight">
              {book.title}
            </h3>
            <p className="mt-2.5 text-xs tracking-[0.06em] uppercase opacity-75">
              {book.author}
            </p>
          </div>

          <div className="border-t border-black/10 pt-2.5 flex items-center justify-between text-[10px] font-mono-meta uppercase tracking-[0.1em] opacity-65">
            <span>Klik untuk tutup</span>
            {book.status === 'reading' && book.currentPage ? (
              <span>Hal. {book.currentPage}</span>
            ) : book.status === 'finished' && book.rating ? (
              <span>Rating {book.rating}/5</span>
            ) : (
              <span>Reading List</span>
            )}
          </div>
        </div>

        {/* 3. Editorial Info & Controls Panel (Spec #4.1 & #10) */}
        <div className="bc-book__information">
          <div>
            <div className="flex items-start justify-between gap-2">
              <span className="font-mono-meta text-[10px] uppercase tracking-[0.12em] text-black/50">
                Detail Buku
              </span>
              <button
                type="button"
                aria-label="Tutup detail buku"
                onClick={onToggleOpen}
                className="text-black/45 hover:text-black p-0.5 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <h4 className="font-editorial text-xl font-medium leading-tight mt-1.5 text-[#111111]">
              {book.title}
            </h4>
            <p className="text-xs text-black/60 mt-1">{book.author}</p>

            <p className="text-xs text-black/75 leading-relaxed mt-3.5">{book.description}</p>

            {/* Status-specific info */}
            {book.status === 'finished' && (
              <div className="mt-4 pt-3 border-t border-black/10">
                <div className="flex items-center gap-1 mb-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`w-3.5 h-3.5 ${
                        star <= (book.rating ?? 0)
                          ? 'fill-[#111111] text-[#111111]'
                          : 'text-black/20'
                      }`}
                    />
                  ))}
                  <span className="font-mono-meta text-[11px] ml-1.5 text-black/70">
                    {book.rating ?? 0}/5
                  </span>
                </div>
                {book.review && (
                  <p className="text-xs italic text-black/70 leading-relaxed">
                    “{book.review}”
                  </p>
                )}
              </div>
            )}

            {book.status === 'reading' && (
              <div className="mt-4 pt-3 border-t border-black/10">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-black/60">Progres Bacaan</span>
                  <span className="font-mono-meta font-medium">
                    Hal. {book.currentPage ?? 1}
                    {book.totalPages ? ` / ${book.totalPages}` : ''}
                  </span>
                </div>
                {progressPercent !== null && (
                  <div className="w-full h-1.5 bg-black/10 overflow-hidden">
                    <div
                      className="h-full bg-[#111111] transition-all"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Bottom Controls: Quick Status Switch (Spec #4.1) + Edit Info (Spec #10) */}
          <div className="pt-4 mt-4 border-t border-black/10 space-y-2.5">
            <div>
              <span className="block font-mono-meta text-[9px] uppercase tracking-[0.12em] text-black/50 mb-1.5">
                Status Bacaan
              </span>
              <div className="grid grid-cols-3 gap-1">
                {(['unread', 'reading', 'finished'] as ReadingStatus[]).map((st) => {
                  const active = book.status === st;
                  const shortLabel =
                    st === 'unread' ? 'Belum' : st === 'reading' ? 'Sedang' : 'Selesai';
                  return (
                    <button
                      key={st}
                      type="button"
                      onClick={() => onQuickStatusChange(st)}
                      className={`py-1.5 px-1 text-[10px] uppercase tracking-[0.06em] border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#111111] text-white border-[#111111]'
                          : 'bg-white text-black/70 border-black/15 hover:border-black'
                      }`}
                    >
                      {shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() => onEditBook(book)}
              className="w-full inline-flex items-center justify-center gap-1.5 border border-black/20 py-1.5 text-[11px] uppercase tracking-[0.08em] hover:border-black hover:bg-black/[0.02] transition-colors cursor-pointer"
            >
              <Pencil className="w-3 h-3" />
              <span>Ubah Informasi Buku</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
