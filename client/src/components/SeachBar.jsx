import { useEffect, useState } from 'react';

export default function SearchBar({ onSearch, delay = 400 }) {
  const [value, setValue] = useState('');

  useEffect(() => {
    // Wait until the user stops typing, then notify the parent
    const timer = setTimeout(() => {
      onSearch(value.trim());
    }, delay);

    // Cleanup: cancel the pending call if value changes or component unmounts
    return () => clearTimeout(timer);
  }, [value, delay, onSearch]);

  return (
    <input
      type="search"
      value={value}
      onChange={(e) => setValue(e.target.value)}
      placeholder="Search by title or author"
      aria-label="Search books"
      style={{ flex: 1, padding: 8 }}
    />
  );
}