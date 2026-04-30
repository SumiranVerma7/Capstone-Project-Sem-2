import React, { useState } from 'react';

function NoteItem({ note, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(note.title);
  const [editContent, setEditContent] = useState(note.content);

  const handleSave = () => {
    if (editTitle.trim() && editContent.trim()) {
      onEdit(note.id, editTitle, editContent);
      setIsEditing(false);
    }
  };

  if (isEditing) {
    return (
      <div className="card">
        <input 
          type="text" 
          value={editTitle} 
          onChange={(e) => setEditTitle(e.target.value)} 
          style={{ marginBottom: '0.5rem' }}
        />
        <textarea 
          value={editContent} 
          onChange={(e) => setEditContent(e.target.value)}
          style={{ flexGrow: 1, minHeight: '80px', marginBottom: '0.5rem' }}
        />
        <div className="card-actions">
          <button className="btn-primary" onClick={handleSave}>Save</button>
          <button className="btn-secondary" onClick={() => setIsEditing(false)}>Cancel</button>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <h3>{note.title}</h3>
      <p>{note.content}</p>
      <div className="card-footer">
        <span>{note.date}</span>
      </div>
      <div className="card-actions">
        <button className="btn-secondary" onClick={() => setIsEditing(true)}>Edit</button>
        <button className="btn-danger" onClick={() => onDelete(note.id)}>Delete</button>
      </div>
    </div>
  );
}

export default NoteItem;
