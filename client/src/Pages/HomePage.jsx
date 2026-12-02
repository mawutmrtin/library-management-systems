import { useEffect, useState } from 'react';
import SearchBar from '../components/SearchBar.jsx';
import BookGrid from '../components/BookGrid.jsx';

const API_URL = import.meta.env.VITE_API_URL;

export default function HomePage() {
  // Shared filter state, owned here and passed down
  const [search, setSearch] = useState('');
  const [genreId, setGenreId] = useState('');
  const [genres, setGenres] = useState([]);

  // Load genres for the filter dropdown (assumes GET /genres exists)
  useEffect(() => {
    fetch(`${API_URL}/genres`)
      .then((res) => (res.ok ? res.json() : []))
      .then(setGenres)
      .catch(() => setGenres([]));
  }, []);

  return (
    <main style={{ maxWidth: 1000, margin: '0 auto', padding: 16 }}>
      <h1>Books</h1>

      <div style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
        <SearchBar onSearch={setSearch} />

        <select
          value={genreId}
          onChange={(e) => setGenreId(e.target.value)}
          aria-label="Filter by genre"
        >
          <option value="">All genres</option>
          {genres.map((g) => (
            <option key={g.id} value={g.id}>
              {g.name}
            </option>
          ))}
        </select>
      </div>

      <BookGrid genreId={genreId} search={search} />
    </main>
  );
}