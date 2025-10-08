import { Book } from '@/types/book';

export const mockBooks: Book[] = [
  {
    id: '1',
    title: 'The Hitchhiker\'s Guide to the Galaxy',
    author: 'Douglas Adams',
    status: 'read',
    rating: 5,
    coverUrl: 'https://covers.openlibrary.org/b/id/12949387-L.jpg',
  },
  {
    id: '2',
    title: 'Project Hail Mary',
    author: 'Andy Weir',
    status: 'reading',
    coverUrl: 'https://covers.openlibrary.org/b/id/10783893-L.jpg',
  },
  {
    id: '3',
    title: 'Dune',
    author: 'Frank Herbert',
    status: 'to-read',
    coverUrl: 'https://covers.openlibrary.org/b/id/11156254-L.jpg',
  },
    {
    id: '4',
    title: 'A-b-c',
    author: 'Author',
    status: 'to-read',
    coverUrl: 'https://covers.openlibrary.org/b/id/11156254-L.jpg',
  },
];
