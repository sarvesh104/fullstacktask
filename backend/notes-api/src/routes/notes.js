const express = require('express');
const router = express.Router();
const {
  getAllNotes,
  getNoteById,
  createNote,
  updateNote,
  deleteNote
} = require('../controllers/notesController');
const { validateNote } = require('../middleware/validation');

router.get('/', getAllNotes);          // GET /api/notes or /api/notes?search=...
router.get('/:id', getNoteById);
router.post('/', validateNote, createNote);
router.put('/:id', validateNote, updateNote);
router.delete('/:id', deleteNote);

module.exports = router;
