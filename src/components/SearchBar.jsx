import React from 'react';

function SearchBar({ searchQuery, setSearchQuery }) {
  return (
    <div style={{ marginBottom: '1rem' }}>
      <input
        type="text"
        placeholder="🔍 Search notes by title or content..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        style={{ marginBottom: 0 }}
      />
    </div>
  );
}

export default SearchBar;
