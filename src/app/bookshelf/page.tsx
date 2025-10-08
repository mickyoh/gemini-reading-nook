'use client';

import { useState, useMemo } from 'react';
import Header from '@/components/Header';
import BookCard from '@/components/BookCard';
import BookFormModal from '@/components/BookFormModal';
import { mockBooks } from '@/data/mockBooks';
import { Book, BookStatus } from '@/types/book';
import { Container, Row, Col, Button, Stack, Form } from 'react-bootstrap';
import { useLocalStorage } from '@/hooks/useLocalStorage';

type SortOption = 'title-asc' | 'title-desc' | 'author-asc' | 'author-desc' | 'rating-desc' | 'rating-asc';

export default function Bookshelf() {
  const [books, setBooks] = useLocalStorage<Book[]>('reading-nook-books', mockBooks);
  const [showModal, setShowModal] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  
  // State for filtering and sorting
  const [filterStatus, setFilterStatus] = useState<BookStatus | 'all'>('all');
  const [sortBy, setSortBy] = useState<SortOption>('title-asc');

  const handleSaveBook = (bookData: Omit<Book, 'id'> & { id?: string }) => {
    if (bookData.id) {
      setBooks(books.map(book => book.id === bookData.id ? { ...book, ...bookData } as Book : book));
    } else {
      const newBook: Book = { ...bookData, id: Date.now().toString() };
      setBooks([newBook, ...books]);
    }
  };

  const handleDeleteBook = (id: string) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      setBooks(books.filter((book) => book.id !== id));
    }
  };

  const handleEditClick = (book: Book) => {
    setEditingBook(book);
    setShowModal(true);
  };

  const handleAddClick = () => {
    setEditingBook(null);
    setShowModal(true);
  };
  
  const handleCloseModal = () => {
    setShowModal(false);
    setEditingBook(null);
  };

  // Derived state for displayed books
  const displayedBooks = useMemo(() => {
    let filtered = books;

    if (filterStatus !== 'all') {
      filtered = books.filter(book => book.status === filterStatus);
    }

    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'title-asc':
          return a.title.localeCompare(b.title);
        case 'title-desc':
          return b.title.localeCompare(a.title);
        case 'author-asc':
          return a.author.localeCompare(b.author);
        case 'author-desc':
          return b.author.localeCompare(a.author);
        case 'rating-asc':
          return (a.rating || 0) - (b.rating || 0);
        case 'rating-desc':
          return (b.rating || 0) - (a.rating || 0);
        default:
          return 0;
      }
    });

    return sorted;
  }, [books, filterStatus, sortBy]);

  return (
    <>
      <Header />
      <Container className="mt-5">
        <Stack direction="horizontal" gap={3} className="mb-4">
          <h1 className="me-auto">My Bookshelf</h1>
          <Button variant="primary" onClick={handleAddClick}>Add New Book</Button>
        </Stack>

        {/* Filter and Sort Controls */}
        <Row className="mb-4 g-2">
          <Col md>
            <Form.Group controlId="filterStatus">
              <Form.Label>Filter by Status</Form.Label>
              <Form.Select value={filterStatus} onChange={e => setFilterStatus(e.target.value as BookStatus | 'all')}>
                <option value="all">All Statuses</option>
                <option value="to-read">To Read</option>
                <option value="reading">Reading</option>
                <option value="read">Read</option>
              </Form.Select>
            </Form.Group>
          </Col>
          <Col md>
            <Form.Group controlId="sortBy">
              <Form.Label>Sort By</Form.Label>
              <Form.Select value={sortBy} onChange={e => setSortBy(e.target.value as SortOption)}>
                <option value="title-asc">Title (A-Z)</option>
                <option value="title-desc">Title (Z-A)</option>
                <option value="author-asc">Author (A-Z)</option>
                <option value="author-desc">Author (Z-A)</option>
                <option value="rating-desc">Rating (High-Low)</option>
                <option value="rating-asc">Rating (Low-High)</option>
              </Form.Select>
            </Form.Group>
          </Col>
        </Row>

        <Row xs={1} sm={2} md={3} lg={4} className="g-4">
          {displayedBooks.map((book) => (
            <Col key={book.id}>
              <BookCard book={book} onDelete={handleDeleteBook} onEdit={handleEditClick} />
            </Col>
          ))}
        </Row>
      </Container>

      <BookFormModal show={showModal} onHide={handleCloseModal} onSave={handleSaveBook} initialData={editingBook} />
    </>
  );
}
