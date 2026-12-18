import { useState } from 'react';
import { LoginView } from './components/auth/LoginView';
import { Navbar } from './components/layout/Navbar';
import { BookFormModal } from './components/modals/BookFormModal';
import { DeleteConfirmModal } from './components/modals/DeleteConfirmModal';
import { ShelfModal } from './components/modals/ShelfModal';
import { BookshelfRow } from './components/shelf/BookshelfRow';
import { FilterBar } from './components/shelf/FilterBar';
import { useLibraryPrototype } from './hooks/useLibraryPrototype';
import { Book, BookFormPayload } from './types/library';

export function App() {
  const {
    session,
    shelves,
    books,
    counts,
    activeTab,
    setActiveTab,
    searchQuery,
    setSearchQuery,
    filters,
    setFilters,
    resetFilters,
    openBookId,
    setOpenBookId,
    isReorderMode,
    toggleReorderMode,
    isDeleteMode,
    toggleDeleteMode,
    selectedBookIds,
    toggleSelectBookForDelete,
    visibleShelves,
    getBooksForShelf,
    login,
    logout,
    addShelf,
    updateShelf,
    deleteShelf,
    addBook,
    updateBook,
    updateBookStatusQuick,
    moveBook,
    deleteSelectedBooks,
  } = useLibraryPrototype();

  const [bookModalOpen, setBookModalOpen] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [shelfModalOpen, setShelfModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  if (!session) {
    return <LoginView onLogin={login} />;
  }

  const handleOpenAddBook = () => {
    setEditingBook(null);
    setBookModalOpen(true);
  };

  const handleOpenEditBook = (book: Book) => {
    setEditingBook(book);
    setBookModalOpen(true);
  };

  const handleSubmitBook = (payload: BookFormPayload, editingBookId?: string) => {
    if (editingBookId) {
      updateBook(editingBookId, payload);
    } else {
      addBook(payload);
    }
  };

  const selectedBooksForDelete = books.filter((b) => selectedBookIds.includes(b.id));

  const pageMeta =
    activeTab === 'reading-list'
      ? {
          eyebrow: 'Antrean Bacaan',
          title: 'Reading List (Belum Dibaca)',
          subtitle:
            'Kumpulan buku fisik yang siap masuk ke meja baca Anda. Klik punggung buku untuk melihat sinopsis atau mengubah status ke Sedang Dibaca.',
        }
      : activeTab === 'currently-reading'
        ? {
            eyebrow: 'Meja Baca Aktif',
            title: 'Sedang Dibaca',
            subtitle:
              'Pantau progres halaman terakhir dari buku yang sedang Anda baca saat ini.',
          }
        : {
            eyebrow: 'Koleksi Pribadi',
            title: 'Book Corner — Rak Keseluruhan',
            subtitle:
              'Klik punggung buku mana saja untuk membuka sampul depan, membaca ulasan, atau mengubah status bacaan langsung di rak.',
          };

  const shelvesWithResults = visibleShelves.filter(
    (shelf) => isReorderMode || activeTab === 'all' || getBooksForShelf(shelf.id).length > 0
  );

  return (
    <div className="min-h-screen bg-white text-[#111111] flex flex-col">
      <Navbar
        activeTab={activeTab}
        onSelectTab={(tab) => {
          setActiveTab(tab);
          setOpenBookId(null);
        }}
        counts={counts}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        isReorderMode={isReorderMode}
        isDeleteMode={isDeleteMode}
        onOpenAddBook={handleOpenAddBook}
        onToggleReorderMode={toggleReorderMode}
        onToggleDeleteMode={toggleDeleteMode}
        onOpenShelfManager={() => setShelfModalOpen(true)}
        onLogout={logout}
      />

      <FilterBar
        activeTab={activeTab}
        shelves={shelves}
        filters={filters}
        onChangeFilters={setFilters}
        onResetFilters={resetFilters}
        isReorderMode={isReorderMode}
        onToggleReorderMode={toggleReorderMode}
        isDeleteMode={isDeleteMode}
        onToggleDeleteMode={toggleDeleteMode}
        selectedDeleteCount={selectedBookIds.length}
        onConfirmDeleteSelected={() => setDeleteModalOpen(true)}
      />

      <main className="flex-1 w-full max-w-[1440px] mx-auto px-5 md:px-10 py-8 md:py-10">
        {/* Editorial Intro Header */}
        <div className="border-b border-black/12 pb-6 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="font-mono-meta text-[10px] uppercase tracking-[0.14em] text-black/50 mb-1.5">
              {pageMeta.eyebrow}
            </p>
            <h1 className="font-editorial text-3xl md:text-5xl font-normal tracking-tight leading-none">
              {pageMeta.title}
            </h1>
          </div>
          <p className="text-xs md:text-sm text-black/60 max-w-md leading-relaxed">
            {pageMeta.subtitle}
          </p>
        </div>

        {/* Shelves Stack */}
        {shelvesWithResults.length === 0 ? (
          <div className="border border-black/12 py-16 px-6 text-center">
            <p className="font-editorial text-2xl mb-2">Tidak ada buku pada tampilan ini</p>
            <p className="text-xs text-black/55">
              Coba bersihkan kata kunci pencarian, ubah filter, atau tambahkan buku baru.
            </p>
          </div>
        ) : (
          <div className="space-y-14">
            {shelvesWithResults.map((shelf) => (
              <BookshelfRow
                key={shelf.id}
                shelf={shelf}
                books={getBooksForShelf(shelf.id)}
                openBookId={openBookId}
                isReorderMode={isReorderMode}
                isDeleteMode={isDeleteMode}
                selectedBookIds={selectedBookIds}
                onToggleOpenBook={(bookId) =>
                  setOpenBookId((prev) => (prev === bookId ? null : bookId))
                }
                onToggleSelectDelete={toggleSelectBookForDelete}
                onEditBook={handleOpenEditBook}
                onQuickStatusChange={(bookId, status) =>
                  updateBookStatusQuick(bookId, status)
                }
                onMoveBook={moveBook}
              />
            ))}
          </div>
        )}
      </main>

      <footer className="border-t border-black/12 py-5 px-5 md:px-10 text-[11px] text-black/50">
        <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-2">
          <span>
            book corner — Prototype UI/UX (Tahap 1) · Total {counts.all} buku pada{' '}
            {shelves.length} rak
          </span>
          <span className="font-mono-meta text-[10px] uppercase tracking-[0.1em]">
            {session.rememberDevice ? 'Perangkat Diingat' : 'Sesi Sementara'}
          </span>
        </div>
      </footer>

      {/* Modals */}
      <BookFormModal
        isOpen={bookModalOpen}
        editingBook={editingBook}
        shelves={shelves}
        onClose={() => setBookModalOpen(false)}
        onSubmit={handleSubmitBook}
      />

      <ShelfModal
        isOpen={shelfModalOpen}
        shelves={shelves}
        books={books}
        onClose={() => setShelfModalOpen(false)}
        onAddShelf={addShelf}
        onUpdateShelf={updateShelf}
        onDeleteShelf={deleteShelf}
      />

      <DeleteConfirmModal
        isOpen={deleteModalOpen}
        selectedBooks={selectedBooksForDelete}
        onClose={() => setDeleteModalOpen(false)}
        onConfirmDelete={deleteSelectedBooks}
      />
    </div>
  );
}

export default App;
