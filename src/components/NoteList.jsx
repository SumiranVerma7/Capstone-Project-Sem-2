import React from 'react';
import NoteItem from './NoteItem';

function NoteList({ notes, onDelete, onEdit }) {
  if (notes.length === 0) {
    return (
      <div className="empty-state">
        <p>No notes found! Add a new note to get started.</p>
      </div>
    );
  }

  return (
    <div className="notes-grid">
      {notes.map(note => (
        <NoteItem 
          key={note.id} 
          note={note} 
          onDelete={onDelete} 
          onEdit={onEdit} 
        />
      ))}
    </div>
  );
}

export default NoteList;
