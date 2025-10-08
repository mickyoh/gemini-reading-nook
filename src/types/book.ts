export type BookStatus = 'read' | 'reading' | 'to-read';

export interface Book {
  id: string;
  title: string;
  author: string;
  coverUrl?: string; // URL to the book cover image
  status: BookStatus;
  summary?: string;
  notes?: string;
  rating?: number; // e.g., 1-5 stars
  completionDate?: string; // YYYY-MM-DD format
}