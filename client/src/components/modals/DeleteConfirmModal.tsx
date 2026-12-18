import { AlertTriangle, X } from 'lucide-react';
import { Book } from '../../types/library';

interface DeleteConfirmModalProps {
  isOpen: boolean;
  selectedBooks: Book[];
  onClose: () => void;
  onConfirmDelete: () => void;
}

export function DeleteConfirmModal({
  isOpen,
  selectedBooks,
  onClose,
  onConfirmDelete,
}: DeleteConfirmModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px] flex items-center justify-center p-4">
      <div
        role="dialog"
        aria-modal="true"
        className="bg-white border border-black/20 w-full max-w-md p-6"
      >
        <div className="flex items-start justify-between border-b border-black/12 pb-3 mb-4">
          <div className="flex items-center gap-2 text-red-700">
            <AlertTriangle className="w-4 h-4" />
            <h2 className="text-sm font-medium uppercase tracking-[0.08em]">
              Konfirmasi Hapus Buku
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup konfirmasi"
            className="text-black/50 hover:text-black cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-sm text-black/75 mb-3">
          Anda akan menghapus <strong>{selectedBooks.length} buku</strong> berikut dari
          koleksi rak Anda:
        </p>

        <ul className="max-h-48 overflow-y-auto border border-black/12 divide-y divide-black/10 mb-5">
          {selectedBooks.map((book) => (
            <li key={book.id} className="px-3 py-2 text-xs">
              <div className="font-medium text-[#111111]">{book.title}</div>
              <div className="text-black/55">{book.author}</div>
            </li>
          ))}
        </ul>

        <div className="flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="border border-black/20 px-4 py-2 text-xs uppercase tracking-[0.08em] hover:border-black cursor-pointer"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={() => {
              onConfirmDelete();
              onClose();
            }}
            className="bg-red-700 text-white px-4 py-2 text-xs uppercase tracking-[0.08em] hover:bg-red-800 cursor-pointer"
          >
            Ya, Hapus ({selectedBooks.length})
          </button>
        </div>
      </div>
    </div>
  );
}
