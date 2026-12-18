export type ReadingStatus = 'unread' | 'reading' | 'finished';

export type ViewTab = 'all' | 'reading-list' | 'currently-reading';

export type SortOption = 'shelf-order' | 'newest' | 'highest-rating';

export interface Shelf {
  id: string;
  name: string;
  description: string;
  orderIndex: number;
}

export interface Book {
  id: string;
  shelfId: string;
  title: string;
  author: string;
  description: string;
  status: ReadingStatus;
  rating?: number; // 1..5 when status === 'finished'
  review?: string; // when status === 'finished'
  currentPage?: number; // when status === 'reading'
  totalPages?: number;
  spineColor: string;
  spineTextColor: string;
  coverColor: string;
  coverAccentColor: string;
  spineWidth: number; // px (42..62)
  bookHeight: number; // px (340..420)
  orderIndex: number;
  createdAt: string; // ISO date
}

export interface FilterState {
  minRating: number; // 0 = all, 4 = 4+, 5 = 5
  sortBy: SortOption;
  onlyFinished: boolean;
  selectedShelfIds: string[]; // empty = show all shelves
}

export interface UserSession {
  name: string;
  email: string;
  rememberDevice: boolean;
  loggedInAt: string;
}

export interface BookFormPayload {
  title: string;
  author: string;
  description: string;
  shelfId: string;
  status: ReadingStatus;
  rating?: number;
  review?: string;
  currentPage?: number;
  totalPages?: number;
  spineColor: string;
  spineTextColor: string;
  coverColor: string;
  coverAccentColor: string;
}
