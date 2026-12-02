import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

const API_URL = import.meta.env.VITE_API_URL;

export default function BookDetail() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadBook() {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch(`${API_URL}/books/${id}`, {
          signal: controller.signal,
        });
        if (res.status === 404) throw new Error('Book not found');
        if (!res.ok) throw new Error(`Request failed (${res.status})`);

        setBook(await res.json());
      } catch (err) {
        if (err.name !== 'AbortError') setError(err.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadBook();
    return () => controller.abort();
  }, [id]);

  return (
    <main style={{ maxWidth: 700, margin: '0 auto', padding: 16 }}>
      <Link to="/">Back to books</Link>

      {loading && <p>Loading book...</p>}
      {error && <p role="alert">{error}</p>}

      {book && (
        <article>
          <h1>{book.title}</h1>
          <p>by {book.author}</p>
          {book.genre?.name && <p>Genre: {book.genre.name}</p>}
          {book.description && <p>{book.description}</p>}
        </article>
      )}
    </main>
  );
}