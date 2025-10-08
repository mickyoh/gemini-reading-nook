'use client';

import { useState, useEffect } from 'react';
import { Modal, Button, Form, Row, Col, InputGroup, Spinner } from 'react-bootstrap';
import { Book, BookStatus } from '@/types/book';

type BookFormData = Omit<Book, 'id'> & { id?: string };

interface BookFormModalProps {
  show: boolean;
  onHide: () => void;
  onSave: (book: BookFormData) => void;
  initialData?: Book | null;
}

const getTodayDateString = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export default function BookFormModal({ show, onHide, onSave, initialData }: BookFormModalProps) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [status, setStatus] = useState<BookStatus>('to-read');
  const [coverUrl, setCoverUrl] = useState('');
  const [rating, setRating] = useState<number | undefined>(undefined);
  const [notes, setNotes] = useState('');
  const [completionDate, setCompletionDate] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const isEditing = !!initialData;

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title);
      setAuthor(initialData.author);
      setStatus(initialData.status);
      setCoverUrl(initialData.coverUrl || '');
      setRating(initialData.rating);
      setNotes(initialData.notes || '');
      setCompletionDate(initialData.completionDate || '');
    } else {
      setTitle('');
      setAuthor('');
      setStatus('to-read');
      setCoverUrl('');
      setRating(undefined);
      setNotes('');
      setCompletionDate('');
    }
  }, [initialData, show]);

  useEffect(() => {
    if (status === 'read' && !completionDate) {
      setCompletionDate(getTodayDateString());
    }
  }, [status, completionDate]);

  const handleCoverSearch = async () => {
    if (!title) {
      alert('Please enter a title to search for a cover.');
      return;
    }
    setIsSearching(true);
    try {
      const query = `intitle:${encodeURIComponent(title)}${author ? `+inauthor:${encodeURIComponent(author)}` : ''}`;
      const response = await fetch(`https://www.googleapis.com/books/v1/volumes?q=${query}&fields=items(volumeInfo/imageLinks)`);
      if (!response.ok) throw new Error('Network response was not ok');
      const data = await response.json();
      const imageUrl = data.items?.[0]?.volumeInfo?.imageLinks?.thumbnail || data.items?.[0]?.volumeInfo?.imageLinks?.smallThumbnail;
      if (imageUrl) {
        setCoverUrl(imageUrl.replace(/^http:\/\//i, 'https://'));
      } else {
        alert('Could not find a cover for this book. Please provide a URL manually.');
      }
    } catch (error) {
      console.error('Error fetching book cover:', error);
      alert('An error occurred while searching for the cover.');
    } finally {
      setIsSearching(false);
    }
  };

  const handleSubmit = () => {
    if (!title || !author) {
      alert('Please fill out both title and author.');
      return;
    }
    const bookData: BookFormData = {
      ...initialData,
      title,
      author,
      status,
      coverUrl,
      rating,
      notes,
      completionDate: status === 'read' ? completionDate : '',
    };
    onSave(bookData);
    onHide();
  };

  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton>
        <Modal.Title>{isEditing ? 'Edit Book' : 'Add a New Book'}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          <Form.Group className="mb-3" controlId="formBookTitle"><Form.Label>Title</Form.Label><Form.Control type="text" placeholder="Enter book title" value={title} onChange={(e) => setTitle(e.target.value)} required /></Form.Group>
          <Form.Group className="mb-3" controlId="formBookAuthor"><Form.Label>Author</Form.Label><Form.Control type="text" placeholder="Enter author's name" value={author} onChange={(e) => setAuthor(e.target.value)} required /></Form.Group>
          <Form.Group className="mb-3" controlId="formBookCoverUrl"><Form.Label>Cover Image URL</Form.Label><InputGroup><Form.Control type="text" placeholder="Enter URL or search automatically" value={coverUrl} onChange={(e) => setCoverUrl(e.target.value)} /><Button variant="outline-secondary" onClick={handleCoverSearch} disabled={isSearching}>{isSearching ? <Spinner as="span" animation="border" size="sm" role="status" aria-hidden="true" /> : 'Search'}</Button></InputGroup></Form.Group>
          
          <Row>
            <Col>
              <Form.Group className="mb-3" controlId="formBookStatus">
                <Form.Label>Status</Form.Label>
                <Form.Select value={status} onChange={(e) => setStatus(e.target.value as BookStatus)}>
                  <option value="to-read">To Read</option>
                  <option value="reading">Reading</option>
                  <option value="read">Read</option>
                </Form.Select>
              </Form.Group>
            </Col>
            {status === 'read' && (
              <Col>
                <Form.Group className="mb-3" controlId="formBookCompletionDate">
                  <Form.Label>Date Finished</Form.Label>
                  <Form.Control type="date" value={completionDate} onChange={(e) => setCompletionDate(e.target.value)} />
                </Form.Group>
              </Col>
            )}
          </Row>

          <Form.Group className="mb-3" controlId="formBookRating"><Form.Label>Rating</Form.Label><Form.Select value={rating || ''} onChange={(e) => setRating(e.target.value ? parseInt(e.target.value) : undefined)}><option value="">No rating</option><option value="1">★☆☆☆☆</option><option value="2">★★☆☆☆</option><option value="3">★★★☆☆</option><option value="4">★★★★☆</option><option value="5">★★★★★</option></Form.Select></Form.Group>
          <Form.Group className="mb-3" controlId="formBookNotes"><Form.Label>Notes</Form.Label><Form.Control as="textarea" rows={3} placeholder="Your thoughts, quotes, etc." value={notes} onChange={(e) => setNotes(e.target.value)} /></Form.Group>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>Close</Button>
        <Button variant="primary" onClick={handleSubmit}>{isEditing ? 'Save Changes' : 'Add Book'}</Button>
      </Modal.Footer>
    </Modal>
  );
}
