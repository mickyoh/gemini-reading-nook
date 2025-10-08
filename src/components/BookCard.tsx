'use client';

import { Book } from '@/types/book';
import { Card, Badge, Button, Stack } from 'react-bootstrap';

interface BookCardProps {
  book: Book;
  onDelete: (id: string) => void;
  onEdit: (book: Book) => void;
}

const statusVariantMapping: { [key in Book['status']]: string } = {
  'read': 'success',
  'reading': 'primary',
  'to-read': 'secondary',
};

const StarRating = ({ rating }: { rating: number }) => {
  const fullStar = '★';
  const emptyStar = '☆';
  return (
    <div className="text-warning">
      {fullStar.repeat(rating)}
      {emptyStar.repeat(5 - rating)}
    </div>
  );
};

export default function BookCard({ book, onDelete, onEdit }: BookCardProps) {
  return (
    <Card className="h-100 shadow-sm">
      <Card.Img
        variant="top"
        src={book.coverUrl || 'https://via.placeholder.com/150x220.png?text=No+Cover'}
        alt={`Cover of ${book.title}`}
        style={{ height: '300px', objectFit: 'cover' }}
        onError={(e) => {
          const target = e.target as HTMLImageElement;
          target.onerror = null;
          target.src = 'https://via.placeholder.com/150x220.png?text=No+Cover';
        }}
      />
      <Card.Body className="d-flex flex-column">
        <Card.Title className="flex-grow-1">{book.title}</Card.Title>
        <Card.Text className="text-muted mb-2">{book.author}</Card.Text>
        {book.rating && <StarRating rating={book.rating} />}
      </Card.Body>
      <Card.Footer>
        <Stack direction="horizontal" gap={2} className="align-items-center">
          <div>
            <Badge pill bg={statusVariantMapping[book.status]}>
              {book.status.charAt(0).toUpperCase() + book.status.slice(1)}
            </Badge>
            {book.status === 'read' && book.completionDate && (
              <div className="text-muted small mt-1">
                Finished: {book.completionDate}
              </div>
            )}
          </div>
          <div className="ms-auto d-flex gap-2">
            <Button variant="outline-secondary" size="sm" onClick={() => onEdit(book)}>Edit</Button>
            <Button variant="outline-danger" size="sm" onClick={() => onDelete(book.id)}>Delete</Button>
          </div>
        </Stack>
      </Card.Footer>
    </Card>
  );
}
