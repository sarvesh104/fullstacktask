const { readDB, writeDB } = require('../db/database');

const getAllNotes = (req, res) => {
  const { search } = req.query;
  const db = readDB();

  let notes = db.notes;

  if (search && search.trim() !== '') {
    const term = search.trim().toLowerCase();
    notes = notes.filter(
      n => n.title.toLowerCase().includes(term) || n.content.toLowerCase().includes(term)
    );
  }

  // Sort newest-updated first
  notes = [...notes].sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));

  res.json({ success: true, data: notes, total: notes.length });
};

const getNoteById = (req, res) => {
  const id = Number(req.params.id);
  if (isNaN(id)) {
    return res.status(400).json({ success: false, message: 'Invalid note ID' });
  }

  const db = readDB();
  const note = db.notes.find(n => n.id === id);

  if (!note) {
    return res.status(404).json({ success: false, message: 'Note not found' });
  }

  res.json({ success: true, data: note });
};

const createNote = (req, res) => {
  const { title, content } = req.body;
  const db = readDB();
  const now = new Date().toISOString();

  const note = {
    id: db.nextId,
    title,
    content: content || '',
    createdAt: now,
    updatedAt: now
  };

  db.notes.push(note);
  db.nextId += 1;
  writeDB(db);

  res.status(201).json({ success: true, data: note, message: 'Note created successfully' });
};

const updateNote = (req, res) => {
  const id = Number(req.params.id);
  if (isNaN(id)) {
    return res.status(400).json({ success: false, message: 'Invalid note ID' });
  }

  const db = readDB();
  const index = db.notes.findIndex(n => n.id === id);

  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Note not found' });
  }

  const { title, content } = req.body;
  const now = new Date().toISOString();

  db.notes[index] = {
    ...db.notes[index],
    title,
    content: content !== undefined ? content : db.notes[index].content,
    updatedAt: now
  };

  writeDB(db);
  res.json({ success: true, data: db.notes[index], message: 'Note updated successfully' });
};

const deleteNote = (req, res) => {
  const id = Number(req.params.id);
  if (isNaN(id)) {
    return res.status(400).json({ success: false, message: 'Invalid note ID' });
  }

  const db = readDB();
  const index = db.notes.findIndex(n => n.id === id);

  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Note not found' });
  }

  db.notes.splice(index, 1);
  writeDB(db);

  res.json({ success: true, message: 'Note deleted successfully' });
};

module.exports = { getAllNotes, getNoteById, createNote, updateNote, deleteNote };
