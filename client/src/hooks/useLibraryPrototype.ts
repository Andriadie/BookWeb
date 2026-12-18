import { useCallback, useEffect, useMemo, useState } from 'react';
import { INITIAL_BOOKS, INITIAL_SHELVES } from '../data/mockLibrary';
import {
  Book,
  BookFormPayload,
  FilterState,
  ReadingStatus,
  Shelf,
  UserSession,
  ViewTab,
} from '../types/library';

const SESSION_KEY = 'book_corner_prototype_session_v1';

const DEFAULT_FILTERS: FilterState = {
  minRating: 0,
  sortBy: 'shelf-order',
  onlyFinished: false,
  selectedShelfIds: [],
};

function loadInitialSession(): UserSession | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as UserSession;
    return parsed.rememberDevice ? parsed : null;
  } catch {
    return null;
  }
}

export function useLibraryPrototype() {
  const [session, setSession] = useState<UserSession | null>(() => loadInitialSession());
  const [shelves, setShelves] = useState<Shelf[]>(INITIAL_SHELVES);
  const [books, setBooks] = useState<Book[]>(INITIAL_BOOKS);

  const [activeTab, setActiveTab] = useState<ViewTab>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);

  const [openBookId, setOpenBookId] = useState<string | null>('book-1');
  const [isReorderMode, setIsReorderMode] = useState(false);
  const [isDeleteMode, setIsDeleteMode] = useState(false);
  const [selectedBookIds, setSelectedBookIds] = useState<string[]>([]);

  // Persist session only when "Ingat perangkat ini" is checked
  useEffect(() => {
    try {
      if (session?.rememberDevice) {
        localStorage.setItem(SESSION_KEY, JSON.stringify(session));
      } else {
        localStorage.removeItem(SESSION_KEY);
      }
    } catch {
      // Ignore storage quota errors in prototype
    }
  }, [session]);

  // Auth actions
  const login = useCallback((name: string, email: string, rememberDevice: boolean) => {
    setSession({
      name: name.trim() || 'Pembaca',
      email: email.trim() || 'reader@bookcorner.local',
      rememberDevice,
      loggedInAt: new Date().toISOString(),
    });
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(SESSION_KEY);
    setSession(null);
    setIsReorderMode(false);
    setIsDeleteMode(false);
    setSelectedBookIds([]);
  }, []);

  // Toggle Reorder Mode (Spec #11: filters MUST be disabled when reorder is active)
  const toggleReorderMode = useCallback(() => {
    setIsReorderMode((prev) => {
      const next = !prev;
      if (next) {
        setFilters(DEFAULT_FILTERS);
        setSearchQuery('');
        setActiveTab('all');
        setIsDeleteMode(false);
        setSelectedBookIds([]);
        setOpenBookId(null);
      }
      return next;
    });
  }, []);

  // Toggle Delete Mode (Spec #12)
  const toggleDeleteMode = useCallback(() => {
    setIsDeleteMode((prev) => {
      const next = !prev;
      if (next) {
        setIsReorderMode(false);
        setOpenBookId(null);
      } else {
        setSelectedBookIds([]);
      }
      return next;
    });
  }, []);

  const toggleSelectBookForDelete = useCallback((bookId: string) => {
    setSelectedBookIds((prev) =>
      prev.includes(bookId) ? prev.filter((id) => id !== bookId) : [...prev, bookId]
    );
  }, []);

  // Shelf CRUD (Spec #8)
  const addShelf = useCallback((name: string, description: string) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    setShelves((prev) => [
      ...prev,
      {
        id: `shelf-${Date.now()}`,
        name: trimmed,
        description: description.trim() || 'Rak koleksi pribadi.',
        orderIndex: prev.length,
      },
    ]);
  }, []);

  const updateShelf = useCallback((shelfId: string, name: string, description: string) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    setShelves((prev) =>
      prev.map((s) =>
        s.id === shelfId
          ? { ...s, name: trimmed, description: description.trim() || s.description }
          : s
      )
    );
  }, []);

  const deleteShelf = useCallback((shelfId: string, moveBooksToShelfId?: string) => {
    if (moveBooksToShelfId) {
      setBooks((prev) =>
        prev.map((b) => (b.shelfId === shelfId ? { ...b, shelfId: moveBooksToShelfId } : b))
      );
    } else {
      setBooks((prev) => prev.filter((b) => b.shelfId !== shelfId));
    }
    setShelves((prev) => prev.filter((s) => s.id !== shelfId));
    setFilters((prev) => ({
      ...prev,
      selectedShelfIds: prev.selectedShelfIds.filter((id) => id !== shelfId),
    }));
  }, []);

  // Book CRUD (Spec #9, #10, #4.1)
  const addBook = useCallback(
    (payload: BookFormPayload) => {
      const targetBooks = books.filter((b) => b.shelfId === payload.shelfId);
      const heights = [350, 368, 384, 398, 412];
      const widths = [44, 48, 52, 56];
      const newBook: Book = {
        id: `book-${Date.now()}`,
        shelfId: payload.shelfId,
        title: payload.title.trim(),
        author: payload.author.trim(),
        description: payload.description.trim(),
        status: payload.status,
        rating: payload.status === 'finished' ? payload.rating ?? 5 : undefined,
        review: payload.status === 'finished' ? payload.review?.trim() : undefined,
        currentPage: payload.status === 'reading' ? payload.currentPage ?? 1 : undefined,
        totalPages: payload.status === 'reading' ? payload.totalPages : undefined,
        spineColor: payload.spineColor,
        spineTextColor: payload.spineTextColor,
        coverColor: payload.coverColor,
        coverAccentColor: payload.coverAccentColor,
        spineWidth: widths[targetBooks.length % widths.length],
        bookHeight: heights[targetBooks.length % heights.length],
        orderIndex: targetBooks.length,
        createdAt: new Date().toISOString(),
      };
      setBooks((prev) => [...prev, newBook]);
      setOpenBookId(newBook.id);
    },
    [books]
  );

  const updateBook = useCallback((bookId: string, payload: BookFormPayload) => {
    setBooks((prev) =>
      prev.map((b) => {
        if (b.id !== bookId) return b;
        return {
          ...b,
          title: payload.title.trim(),
          author: payload.author.trim(),
          description: payload.description.trim(),
          shelfId: payload.shelfId,
          status: payload.status,
          rating: payload.status === 'finished' ? payload.rating ?? b.rating ?? 5 : undefined,
          review: payload.status === 'finished' ? payload.review?.trim() : undefined,
          currentPage: payload.status === 'reading' ? payload.currentPage ?? b.currentPage ?? 1 : undefined,
          totalPages: payload.status === 'reading' ? payload.totalPages : undefined,
          spineColor: payload.spineColor,
          spineTextColor: payload.spineTextColor,
          coverColor: payload.coverColor,
          coverAccentColor: payload.coverAccentColor,
        };
      })
    );
  }, []);

  const updateBookStatusQuick = useCallback(
    (
      bookId: string,
      status: ReadingStatus,
      extras?: { currentPage?: number; rating?: number; review?: string }
    ) => {
      setBooks((prev) =>
        prev.map((b) => {
          if (b.id !== bookId) return b;
          if (status === 'unread') {
            return { ...b, status: 'unread', currentPage: undefined, rating: undefined, review: undefined };
          }
          if (status === 'reading') {
            return {
              ...b,
              status: 'reading',
              currentPage: extras?.currentPage ?? b.currentPage ?? 1,
              rating: undefined,
              review: undefined,
            };
          }
          return {
            ...b,
            status: 'finished',
            rating: extras?.rating ?? b.rating ?? 5,
            review: extras?.review ?? b.review,
            currentPage: undefined,
          };
        })
      );
    },
    []
  );

  // Drag & Drop Reorder (Spec #11)
  const moveBook = useCallback(
    (draggedBookId: string, targetShelfId: string, targetBookId?: string) => {
      setBooks((prev) => {
        const dragged = prev.find((b) => b.id === draggedBookId);
        if (!dragged) return prev;

        const remaining = prev.filter((b) => b.id !== draggedBookId);
        const shelfBooks = remaining
          .filter((b) => b.shelfId === targetShelfId)
          .sort((a, b) => a.orderIndex - b.orderIndex);

        const updatedBook: Book = { ...dragged, shelfId: targetShelfId };

        if (targetBookId && targetBookId !== draggedBookId) {
          const targetIdx = shelfBooks.findIndex((b) => b.id === targetBookId);
          if (targetIdx >= 0) {
            shelfBooks.splice(targetIdx, 0, updatedBook);
          } else {
            shelfBooks.push(updatedBook);
          }
        } else {
          shelfBooks.push(updatedBook);
        }

        const reindexedTarget = shelfBooks.map((b, idx) => ({ ...b, orderIndex: idx }));
        const otherBooks = remaining.filter((b) => b.shelfId !== targetShelfId);

        return [...otherBooks, ...reindexedTarget];
      });
    },
    []
  );

  // Bulk Delete (Spec #12)
  const deleteSelectedBooks = useCallback(() => {
    setBooks((prev) => prev.filter((b) => !selectedBookIds.includes(b.id)));
    if (openBookId && selectedBookIds.includes(openBookId)) {
      setOpenBookId(null);
    }
    setSelectedBookIds([]);
    setIsDeleteMode(false);
  }, [selectedBookIds, openBookId]);

  // Derived Filtered Books & Shelves
  const counts = useMemo(
    () => ({
      all: books.length,
      unread: books.filter((b) => b.status === 'unread').length,
      reading: books.filter((b) => b.status === 'reading').length,
      finished: books.filter((b) => b.status === 'finished').length,
    }),
    [books]
  );

  const visibleShelves = useMemo(() => {
    const sortedShelves = [...shelves].sort((a, b) => a.orderIndex - b.orderIndex);
    if (!isReorderMode && activeTab === 'all' && filters.selectedShelfIds.length > 0) {
      return sortedShelves.filter((s) => filters.selectedShelfIds.includes(s.id));
    }
    return sortedShelves;
  }, [shelves, filters.selectedShelfIds, isReorderMode, activeTab]);

  const getBooksForShelf = useCallback(
    (shelfId: string) => {
      const q = searchQuery.trim().toLowerCase();
      const shelfName = shelves.find((s) => s.id === shelfId)?.name.toLowerCase() ?? '';

      let list = books.filter((b) => b.shelfId === shelfId);

      // Tab filter
      if (!isReorderMode) {
        if (activeTab === 'reading-list') {
          list = list.filter((b) => b.status === 'unread');
        } else if (activeTab === 'currently-reading') {
          list = list.filter((b) => b.status === 'reading');
        }
      }

      // Search filter (Spec #7)
      if (!isReorderMode && q) {
        list = list.filter(
          (b) =>
            b.title.toLowerCase().includes(q) ||
            b.author.toLowerCase().includes(q) ||
            b.description.toLowerCase().includes(q) ||
            shelfName.includes(q)
        );
      }

      // Attribute filters (Spec #4) - only outside Reorder Mode
      if (!isReorderMode && activeTab === 'all') {
        if (filters.onlyFinished) {
          list = list.filter((b) => b.status === 'finished');
        }
        if (filters.minRating > 0) {
          list = list.filter((b) => (b.rating ?? 0) >= filters.minRating);
        }
      }

      // Sorting
      if (!isReorderMode && filters.sortBy === 'newest') {
        list = [...list].sort(
          (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
      } else if (!isReorderMode && filters.sortBy === 'highest-rating') {
        list = [...list].sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
      } else {
        list = [...list].sort((a, b) => a.orderIndex - b.orderIndex);
      }

      return list;
    },
    [books, shelves, activeTab, searchQuery, filters, isReorderMode]
  );

  return {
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
    resetFilters: () => setFilters(DEFAULT_FILTERS),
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
  };
}
