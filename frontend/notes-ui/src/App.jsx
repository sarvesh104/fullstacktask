import { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import NoteCard from './components/NoteCard';
import NoteForm from './components/NoteForm';
import NoteDetail from './components/NoteDetail';
import DeleteModal from './components/DeleteModal';
import EmptyState from './components/EmptyState';
import Spinner from './components/Spinner';
import { getAllNotes, createNote, updateNote, deleteNote } from './api/notesApi';

export default function App() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

  // Modal state
  const [showForm, setShowForm] = useState(false);
  const [editingNote, setEditingNote] = useState(null);   // note object to edit
  const [viewingNote, setViewingNote] = useState(null);   // note object to view
  const [deletingNote, setDeletingNote] = useState(null); // note object to delete

  const fetchNotes = useCallback(async (q = '') => {
    setLoading(true);
    setError('');
    try {
      const res = await getAllNotes(q);
      setNotes(res.data);
    } catch {
      setError('Failed to load notes. Is the backend running?');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const delay = setTimeout(() => fetchNotes(search), 300);
    return () => clearTimeout(delay);
  }, [search, fetchNotes]);

  const handleCreate = async (data) => {
    const res = await createNote(data);
    setNotes(prev => [res.data, ...prev]);
    setShowForm(false);
  };

  const handleUpdate = async (data) => {
    const res = await updateNote(editingNote.id, data);
    setNotes(prev => prev.map(n => n.id === editingNote.id ? res.data : n));
    setEditingNote(null);
    if (viewingNote?.id === editingNote.id) setViewingNote(res.data);
  };

  const handleDelete = async () => {
    await deleteNote(deletingNote.id);
    setNotes(prev => prev.filter(n => n.id !== deletingNote.id));
    if (viewingNote?.id === deletingNote.id) setViewingNote(null);
    setDeletingNote(null);
  };

  const openEdit = (note) => {
    setEditingNote(note);
    setViewingNote(null);
  };

  const openDelete = (note) => {
    setDeletingNote(note);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onNewNote={() => setShowForm(true)} />

      <main className="max-w-5xl mx-auto px-4 py-8">
        <SearchBar value={search} onChange={setSearch} />

        {error && (
          <div className="mt-4 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
            {error}
          </div>
        )}

        {loading ? (
          <div className="flex justify-center mt-20">
            <Spinner />
          </div>
        ) : notes.length === 0 ? (
          <EmptyState
            isSearch={search.trim() !== ''}
            onNewNote={() => setShowForm(true)}
          />
        ) : (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {notes.map(note => (
              <NoteCard
                key={note.id}
                note={note}
                onView={() => setViewingNote(note)}
                onEdit={() => openEdit(note)}
                onDelete={() => openDelete(note)}
              />
            ))}
          </div>
        )}

        <p className="mt-8 text-center text-xs text-gray-400">
          {!loading && `${notes.length} note${notes.length !== 1 ? 's' : ''}`}
          {search && ` matching "${search}"`}
        </p>
      </main>

      {/* Create Note Modal */}
      {showForm && (
        <NoteForm
          onSave={handleCreate}
          onClose={() => setShowForm(false)}
        />
      )}

      {/* Edit Note Modal */}
      {editingNote && (
        <NoteForm
          note={editingNote}
          onSave={handleUpdate}
          onClose={() => setEditingNote(null)}
        />
      )}

      {/* View Note Modal */}
      {viewingNote && (
        <NoteDetail
          note={viewingNote}
          onEdit={() => openEdit(viewingNote)}
          onDelete={() => openDelete(viewingNote)}
          onClose={() => setViewingNote(null)}
        />
      )}

      {/* Delete Confirmation Modal */}
      {deletingNote && (
        <DeleteModal
          note={deletingNote}
          onConfirm={handleDelete}
          onCancel={() => setDeletingNote(null)}
        />
      )}
    </div>
  );
}
