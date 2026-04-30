import React, { useState } from 'react';

function NoteForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const charLimit = 300;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    onAdd(title, content);
    setTitle('');
    setContent('');
  };

  const handleContentChange = (e) => {
    if (charLimit - e.target.value.length >= 0) {
      setContent(e.target.value);
    }
  };

  return (
    <div className="card" style={{ marginBottom: '2rem' }}>
      <h2>Add a New Note</h2>
      <form onSubmit={handleSubmit} style={{ marginTop: '1rem' }}>
        <input
          type="text"
          placeholder="Note Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <textarea
          placeholder="Note Content"
          value={content}
          onChange={handleContentChange}
          required
        />
        <span className="char-limit">
          {charLimit - content.length} characters remaining
        </span>
        <button type="submit" className="btn-primary">
          Save Note
        </button>
      </form>
    </div>
  );
}

export default NoteForm;
