import { DragEvent, useState } from 'react';
import { Book, ReadingStatus, Shelf } from '../../types/library';
import { BookSpineCard } from './BookSpineCard';

interface BookshelfRowProps {
  shelf: Shelf;
  books: Book[];
  openBookId: string | null;
  isReorderMode: boolean;
  isDeleteMode: boolean;
  selectedBookIds: string[];
  onToggleOpenBook: (bookId: string) => void;
  onToggleSelectDelete: (bookId: string) => void;
  onEditBook: (book: Book) => void;
  onQuickStatusChange: (bookId: string, status: ReadingStatus) => void;
  onMoveBook: (draggedBookId: string, targetShelfId: string, targetBookId?: string) => void;
}

export function BookshelfRow({
  shelf,
  books,
  openBookId,
  isReorderMode,
  isDeleteMode,
  selectedBookIds,
  onToggleOpenBook,
  onToggleSelectDelete,
  onEditBook,
  onQuickStatusChange,
  onMoveBook,
}: BookshelfRowProps) {
  const [isDragOverShelf, setIsDragOverShelf] = useState(false);

  const handleDragStartBook = (e: DragEvent<HTMLElement>, bookId: string) => {
    e.dataTransfer.setData('text/plain', bookId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDropOnShelf = (e: DragEvent<HTMLElement>) => {
    if (!isReorderMode) return;
    e.preventDefault();
    setIsDragOverShelf(false);
    const draggedId = e.dataTransfer.getData('text/plain');
    if (draggedId) {
      onMoveBook(draggedId, shelf.id);
    }
  };

  const handleDropOnBook = (e: DragEvent<HTMLElement>, targetBookId: string) => {
    if (!isReorderMode) return;
    e.preventDefault();
    setIsDragOverShelf(false);
    const draggedId = e.dataTransfer.getData('text/plain');
    if (draggedId) {
      onMoveBook(draggedId, shelf.id, targetBookId);
    }
  };

  return (
    <section
      onDragOver={(e) => {
        if (isReorderMode) {
          e.preventDefault();
          setIsDragOverShelf(true);
        }
      }}
      onDragLeave={() => setIsDragOverShelf(false)}
      onDrop={handleDropOnShelf}
      className={`transition-colors ${
        isDragOverShelf ? 'bg-black/[0.025] ring-1 ring-black/25' : ''
      }`}
    >
      {/* Shelf Header */}
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2 px-1">
        <div className="flex items-baseline gap-3">
          <h2 className="font-editorial text-2xl md:text-[28px] font-normal tracking-tight text-[#111111]">
            {shelf.name}
          </h2>
          <span className="font-mono-meta text-[11px] text-black/45">
            [{String(books.length).padStart(2, '0')}]
          </span>
        </div>
        <p className="text-xs text-black/55 max-w-xl">{shelf.description}</p>
      </div>

      {/* Horizontal Spine Shelf */}
      {books.length === 0 ? (
        <div className="border-b border-black/12 py-12 px-4 text-xs text-black/45 flex items-center justify-between">
          <span>
            {isReorderMode
              ? 'Lepaskan buku di sini untuk memindahkannya ke rak ini.'
              : 'Belum ada buku yang sesuai di rak ini.'}
          </span>
        </div>
      ) : (
        <div className="bc-shelf-track" aria-label={`Rak ${shelf.name}`}>
          {books.map((book) => (
            <BookSpineCard
              key={book.id}
              book={book}
              shelfName={shelf.name}
              isOpen={openBookId === book.id}
              isReorderMode={isReorderMode}
              isDeleteMode={isDeleteMode}
              isSelectedForDelete={selectedBookIds.includes(book.id)}
              onToggleOpen={() => onToggleOpenBook(book.id)}
              onToggleSelectDelete={() => onToggleSelectDelete(book.id)}
              onEditBook={onEditBook}
              onQuickStatusChange={(status) => onQuickStatusChange(book.id, status)}
              onDragStartBook={handleDragStartBook}
              onDropOnBook={handleDropOnBook}
            />
          ))}
        </div>
      )}
    </section>
  );
}
