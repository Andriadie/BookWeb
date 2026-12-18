import { FormEvent, useState } from 'react';
import { Pencil, Plus, Trash2, X } from 'lucide-react';
import { Book, Shelf } from '../../types/library';

interface ShelfModalProps {
  isOpen: boolean;
  shelves: Shelf[];
  books: Book[];
  onClose: () => void;
  onAddShelf: (name: string, description: string) => void;
  onUpdateShelf: (shelfId: string, name: string, description: string) => void;
  onDeleteShelf: (shelfId: string, moveBooksToShelfId?: string) => void;
}

export function ShelfModal({
  isOpen,
  shelves,
  books,
  onClose,
  onAddShelf,
  onUpdateShelf,
  onDeleteShelf,
}: ShelfModalProps) {
  const [newName, setNewName] = useState('');
  const [newDesc, setNewDesc] = useState('');

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editDesc, setEditDesc] = useState('');

  const [deletingShelfId, setDeletingShelfId] = useState<string | null>(null);
  const [moveTargetId, setMoveTargetId] = useState<string>('');

  if (!isOpen) return null;

  const handleAdd = (e: FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    onAddShelf(newName, newDesc);
    setNewName('');
    setNewDesc('');
  };

  const startEdit = (shelf: Shelf) => {
    setEditingId(shelf.id);
    setEditName(shelf.name);
    setEditDesc(shelf.description);
    setDeletingShelfId(null);
  };

  const saveEdit = (shelfId: string) => {
    if (!editName.trim()) return;
    onUpdateShelf(shelfId, editName, editDesc);
    setEditingId(null);
  };

  const startDelete = (shelf: Shelf) => {
    const otherShelves = shelves.filter((s) => s.id !== shelf.id);
    setDeletingShelfId(shelf.id);
    setMoveTargetId(otherShelves[0]?.id ?? '');
    setEditingId(null);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/35 backdrop-blur-[2px] flex items-center justify-center p-4">
      <div
        role="dialog"
        aria-modal="true"
        className="bg-white border border-black/20 w-full max-w-xl max-h-[90vh] overflow-y-auto p-6 md:p-8"
      >
        <div className="flex items-start justify-between border-b border-black/12 pb-4 mb-5">
          <div>
            <p className="font-mono-meta text-[10px] uppercase tracking-[0.12em] text-black/50">
              Manajemen Kategori
            </p>
            <h2 className="font-editorial text-2xl font-normal mt-0.5">
              Tambah, Ubah &amp; Hapus Rak Buku
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal rak"
            className="text-black/50 hover:text-black cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Tambah Rak Baru */}
        <form onSubmit={handleAdd} className="border border-black/15 bg-[#FAFAF9] p-4 mb-6 space-y-3">
          <p className="font-mono-meta text-[10px] uppercase tracking-[0.12em] text-black/60">
            Buat Rak Baru
          </p>
          <input
            type="text"
            required
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Nama rak buku (mis. Sejarah, Biografi, Sains)"
            className="w-full border border-black/20 bg-white px-3 py-2 text-sm focus:outline-none focus:border-black"
          />
          <input
            type="text"
            value={newDesc}
            onChange={(e) => setNewDesc(e.target.value)}
            placeholder="Deskripsi singkat rak (opsional)"
            className="w-full border border-black/20 bg-white px-3 py-2 text-xs focus:outline-none focus:border-black"
          />
          <div className="flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 bg-[#111111] text-white px-4 py-1.5 text-[11px] uppercase tracking-[0.08em] hover:bg-black/85 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Tambah Rak</span>
            </button>
          </div>
        </form>

        {/* Daftar Rak Eksisting */}
        <div className="space-y-2.5">
          <p className="font-mono-meta text-[10px] uppercase tracking-[0.12em] text-black/50">
            Daftar Rak ({shelves.length})
          </p>

          {shelves.map((shelf) => {
            const bookCount = books.filter((b) => b.shelfId === shelf.id).length;
            const isEditing = editingId === shelf.id;
            const isDeleting = deletingShelfId === shelf.id;
            const otherShelves = shelves.filter((s) => s.id !== shelf.id);

            return (
              <div key={shelf.id} className="border border-black/15 p-3.5">
                {isEditing ? (
                  <div className="space-y-2.5">
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="w-full border border-black/25 px-3 py-1.5 text-sm focus:outline-none focus:border-black"
                    />
                    <input
                      type="text"
                      value={editDesc}
                      onChange={(e) => setEditDesc(e.target.value)}
                      className="w-full border border-black/20 px-3 py-1.5 text-xs focus:outline-none focus:border-black"
                    />
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setEditingId(null)}
                        className="border border-black/20 px-3 py-1 text-[11px] cursor-pointer"
                      >
                        Batal
                      </button>
                      <button
                        type="button"
                        onClick={() => saveEdit(shelf.id)}
                        className="bg-[#111111] text-white px-3 py-1 text-[11px] cursor-pointer"
                      >
                        Simpan
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-baseline gap-2">
                        <h3 className="text-sm font-medium">{shelf.name}</h3>
                        <span className="font-mono-meta text-[10px] text-black/50">
                          [{bookCount} buku]
                        </span>
                      </div>
                      <p className="text-xs text-black/60 mt-0.5">{shelf.description}</p>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => startEdit(shelf)}
                        title="Ubah rak"
                        className="border border-black/15 p-1.5 hover:border-black cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={shelves.length <= 1}
                        onClick={() => startDelete(shelf)}
                        title={
                          shelves.length <= 1
                            ? 'Minimal harus ada 1 rak'
                            : 'Hapus rak'
                        }
                        className="border border-black/15 p-1.5 hover:border-red-700 hover:text-red-700 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}

                {isDeleting && (
                  <div className="mt-3 pt-3 border-t border-red-200 bg-red-50/60 p-3 space-y-2.5 text-xs">
                    <p className="text-red-900">
                      Hapus rak <strong>{shelf.name}</strong>?
                      {bookCount > 0 && ` Terdapat ${bookCount} buku di rak ini.`}
                    </p>
                    {bookCount > 0 && otherShelves.length > 0 && (
                      <div>
                        <label className="block text-[11px] text-black/70 mb-1">
                          Pindahkan buku ke rak:
                        </label>
                        <select
                          value={moveTargetId}
                          onChange={(e) => setMoveTargetId(e.target.value)}
                          className="w-full border border-black/20 bg-white px-2.5 py-1.5 text-xs"
                        >
                          {otherShelves.map((s) => (
                            <option key={s.id} value={s.id}>
                              {s.name}
                            </option>
                          ))}
                          <option value="">Hapus sekalian semua bukunya</option>
                        </select>
                      </div>
                    )}
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setDeletingShelfId(null)}
                        className="border border-black/20 bg-white px-3 py-1 text-[11px] cursor-pointer"
                      >
                        Batal
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onDeleteShelf(shelf.id, moveTargetId || undefined);
                          setDeletingShelfId(null);
                        }}
                        className="bg-red-700 text-white px-3 py-1 text-[11px] cursor-pointer"
                      >
                        Konfirmasi Hapus Rak
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
