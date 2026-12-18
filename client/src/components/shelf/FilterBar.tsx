import { useState } from 'react';
import {
  Check,
  ChevronDown,
  Filter,
  Layers,
  Lock,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { FilterState, Shelf, SortOption, ViewTab } from '../../types/library';

interface FilterBarProps {
  activeTab: ViewTab;
  shelves: Shelf[];
  filters: FilterState;
  onChangeFilters: (next: FilterState) => void;
  onResetFilters: () => void;
  isReorderMode: boolean;
  onToggleReorderMode: () => void;
  isDeleteMode: boolean;
  onToggleDeleteMode: () => void;
  selectedDeleteCount: number;
  onConfirmDeleteSelected: () => void;
}

export function FilterBar({
  activeTab,
  shelves,
  filters,
  onChangeFilters,
  onResetFilters,
  isReorderMode,
  onToggleReorderMode,
  isDeleteMode,
  onToggleDeleteMode,
  selectedDeleteCount,
  onConfirmDeleteSelected,
}: FilterBarProps) {
  const [filterPanelOpen, setFilterPanelOpen] = useState(false);
  const [shelfPanelOpen, setShelfPanelOpen] = useState(false);

  const toggleShelfFilter = (shelfId: string) => {
    const exists = filters.selectedShelfIds.includes(shelfId);
    const nextIds = exists
      ? filters.selectedShelfIds.filter((id) => id !== shelfId)
      : [...filters.selectedShelfIds, shelfId];
    onChangeFilters({ ...filters, selectedShelfIds: nextIds });
  };

  const activeFilterCount =
    (filters.minRating > 0 ? 1 : 0) +
    (filters.sortBy !== 'shelf-order' ? 1 : 0) +
    (filters.onlyFinished ? 1 : 0);

  const selectedShelfCount = filters.selectedShelfIds.length;
  const hasAnyFilter = activeFilterCount > 0 || selectedShelfCount > 0;

  return (
    <section className="border-b border-black/12 bg-[#FAFAF9]">
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 py-2.5 flex flex-col gap-2.5">
        {/* Compact Control Strip: Only Toggle Buttons by Default */}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            {activeTab === 'all' ? (
              <>
                {/* Toggle Filter Panel */}
                <button
                  type="button"
                  disabled={isReorderMode}
                  onClick={() => setFilterPanelOpen((prev) => !prev)}
                  aria-expanded={filterPanelOpen && !isReorderMode}
                  className={`inline-flex items-center gap-1.5 border px-3 py-1.5 text-[11px] uppercase tracking-[0.08em] transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
                    (filterPanelOpen && !isReorderMode) || activeFilterCount > 0
                      ? 'border-black bg-[#111111] text-white'
                      : 'border-black/15 bg-white text-[#111111] hover:border-black'
                  }`}
                >
                  {isReorderMode ? (
                    <Lock className="w-3 h-3" />
                  ) : (
                    <Filter className="w-3 h-3" />
                  )}
                  <span>
                    Filter{activeFilterCount > 0 && !isReorderMode ? ` (${activeFilterCount})` : ''}
                  </span>
                  {!isReorderMode && (
                    <ChevronDown
                      className={`w-3 h-3 transition-transform ${
                        filterPanelOpen ? 'rotate-180' : ''
                      }`}
                    />
                  )}
                </button>

                {/* Toggle Tampilkan Rak Panel */}
                <button
                  type="button"
                  disabled={isReorderMode}
                  onClick={() => setShelfPanelOpen((prev) => !prev)}
                  aria-expanded={shelfPanelOpen && !isReorderMode}
                  className={`inline-flex items-center gap-1.5 border px-3 py-1.5 text-[11px] uppercase tracking-[0.08em] transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
                    (shelfPanelOpen && !isReorderMode) || selectedShelfCount > 0
                      ? 'border-black bg-[#111111] text-white'
                      : 'border-black/15 bg-white text-[#111111] hover:border-black'
                  }`}
                >
                  <Layers className="w-3 h-3" />
                  <span>
                    Tampilkan Rak
                    {selectedShelfCount > 0 && !isReorderMode ? ` (${selectedShelfCount})` : ''}
                  </span>
                  {!isReorderMode && (
                    <ChevronDown
                      className={`w-3 h-3 transition-transform ${
                        shelfPanelOpen ? 'rotate-180' : ''
                      }`}
                    />
                  )}
                </button>

                {hasAnyFilter && !isReorderMode && (
                  <button
                    type="button"
                    onClick={onResetFilters}
                    className="inline-flex items-center gap-1 text-[11px] text-black/60 hover:text-black underline underline-offset-4 cursor-pointer ml-1"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Reset</span>
                  </button>
                )}
              </>
            ) : (
              <span className="text-xs text-black/60 py-1">
                {activeTab === 'reading-list'
                  ? 'Menampilkan semua buku yang belum dibaca (Reading List).'
                  : 'Menampilkan semua buku yang sedang Anda baca beserta halaman terakhir.'}
              </span>
            )}
          </div>

          {/* Contextual Mode Controls (Only shown when Reorder or Delete Mode is active from Kelola Buku) */}
          {(isReorderMode || isDeleteMode) && (
            <div className="flex flex-wrap items-center gap-2">
              {isReorderMode && (
                <button
                  type="button"
                  onClick={onToggleReorderMode}
                  className="inline-flex items-center gap-1.5 bg-[#111111] text-white px-3 py-1.5 text-[11px] uppercase tracking-[0.08em] hover:bg-black/85 transition-colors cursor-pointer"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Selesai Ubah Susunan</span>
                </button>
              )}

              {isDeleteMode && (
                <>
                  {selectedDeleteCount > 0 && (
                    <button
                      type="button"
                      onClick={onConfirmDeleteSelected}
                      className="inline-flex items-center gap-1.5 bg-red-700 text-white px-3 py-1.5 text-[11px] uppercase tracking-[0.08em] hover:bg-red-800 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Hapus Terpilih ({selectedDeleteCount})</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={onToggleDeleteMode}
                    className="inline-flex items-center gap-1.5 border border-black/20 bg-white px-3 py-1.5 text-[11px] uppercase tracking-[0.08em] hover:border-black transition-colors cursor-pointer"
                  >
                    <span>Batal Hapus</span>
                  </button>
                </>
              )}
            </div>
          )}
        </div>

        {/* Collapsible Filter Controls */}
        {activeTab === 'all' && !isReorderMode && filterPanelOpen && (
          <div className="flex flex-wrap items-center gap-2.5 pt-2.5 border-t border-black/10">
            <select
              value={filters.sortBy}
              onChange={(e) =>
                onChangeFilters({ ...filters, sortBy: e.target.value as SortOption })
              }
              className="border border-black/15 bg-white px-2.5 py-1.5 text-xs focus:outline-none focus:border-black"
            >
              <option value="shelf-order">Urutan: Susunan Rak</option>
              <option value="newest">Urutan: Baru Ditambahkan</option>
              <option value="highest-rating">Urutan: Rating Tertinggi</option>
            </select>

            <select
              value={filters.minRating}
              onChange={(e) =>
                onChangeFilters({ ...filters, minRating: Number(e.target.value) })
              }
              className="border border-black/15 bg-white px-2.5 py-1.5 text-xs focus:outline-none focus:border-black"
            >
              <option value={0}>Semua Rating</option>
              <option value={4}>Rating ≥ 4 Bintang</option>
              <option value={5}>Rating 5 Bintang</option>
            </select>

            <button
              type="button"
              onClick={() =>
                onChangeFilters({ ...filters, onlyFinished: !filters.onlyFinished })
              }
              className={`inline-flex items-center gap-1.5 border px-3 py-1.5 text-xs transition-colors cursor-pointer ${
                filters.onlyFinished
                  ? 'border-black bg-[#111111] text-white'
                  : 'border-black/15 bg-white text-black/75 hover:border-black'
              }`}
            >
              {filters.onlyFinished && <Check className="w-3 h-3" />}
              <span>Hanya Sudah Dibaca</span>
            </button>
          </div>
        )}

        {/* Collapsible Shelf Selection Pills */}
        {activeTab === 'all' && !isReorderMode && shelfPanelOpen && shelves.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 pt-2.5 border-t border-black/10">
            <button
              type="button"
              onClick={() => onChangeFilters({ ...filters, selectedShelfIds: [] })}
              className={`px-2.5 py-1 text-[11px] border transition-colors cursor-pointer ${
                filters.selectedShelfIds.length === 0
                  ? 'border-black bg-[#111111] text-white'
                  : 'border-black/15 bg-white text-black/65 hover:border-black'
              }`}
            >
              Semua Rak
            </button>
            {shelves.map((shelf) => {
              const selected = filters.selectedShelfIds.includes(shelf.id);
              return (
                <button
                  key={shelf.id}
                  type="button"
                  onClick={() => toggleShelfFilter(shelf.id)}
                  className={`px-2.5 py-1 text-[11px] border transition-colors cursor-pointer ${
                    selected
                      ? 'border-black bg-[#111111] text-white'
                      : 'border-black/15 bg-white text-black/65 hover:border-black'
                  }`}
                >
                  {shelf.name}
                </button>
              );
            })}
          </div>
        )}

        {/* Active Mode Banners */}
        {isReorderMode && (
          <div className="border border-black/20 bg-white px-3.5 py-2 text-xs text-black/80">
            <strong>Mode Ubah Susunan Aktif:</strong> Filter dinonaktifkan sementara sesuai
            spesifikasi. Tarik &amp; lepas (<em>drag &amp; drop</em>) punggung buku ke rak atau
            posisi lain.
          </div>
        )}

        {isDeleteMode && (
          <div className="border border-red-200 bg-red-50/70 px-3.5 py-2 text-xs text-red-900">
            <strong>Mode Hapus Buku:</strong> Klik satu atau beberapa buku pada rak untuk
            memilihnya, lalu tekan tombol <strong>Hapus Terpilih</strong>.
          </div>
        )}
      </div>
    </section>
  );
}
