import { Link } from 'react-router-dom';

export default function BookCard({ book }) {
  return (
    <article
      style={{ border: '1px solid #ccc', borderRadius: 8, padding: 12 }}
    >
      <h3 style={{ margin: '0 0 4px' }}>
        <Link to={`/books/${book.id}`}>{book.title}</Link>
      </h3>
      <p style={{ margin: 0 }}>{book.author}</p>
      {book.genre?.name && (
        <p style={{ margin: '4px 0 0', color: '#666' }}>{book.genre.name}</p>
      )}
    </article>
  );
}