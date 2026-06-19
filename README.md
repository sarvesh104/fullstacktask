# Notes Management System

Full-stack notes app built with Node.js, Express, React and Tailwind CSS.

---

## How to run

You need two terminals open at the same time.

**Terminal 1 - Backend**
```bash
cd backend/notes-api
npm install
npm run dev
```
Runs at http://localhost:5000

**Terminal 2 - Frontend**
```bash
cd frontend/notes-ui
npm install
npm run dev
```
Runs at http://localhost:3000

---

## Tech used

- **Backend** - Node.js, Express.js
- **Frontend** - React 18, Vite, Tailwind CSS, Axios
- **Database** - JSON file using Node's built-in `fs` module

For the database I went with a simple JSON file (`notes.db.json`) instead of SQLite or Postgres because it needs zero setup and works out of the box. The file gets created automatically when you first start the server.

---

## API endpoints

Base URL: `http://localhost:5000/api`

| Method | Endpoint | What it does |
|--------|----------|--------------|
| GET | /notes | get all notes, sorted by last updated |
| GET | /notes?search=keyword | search by title or content |
| GET | /notes/:id | get a single note |
| POST | /notes | create a note |
| PUT | /notes/:id | update a note |
| DELETE | /notes/:id | delete a note |

All responses follow this format:
```json
{
  "success": true,
  "data": { ... },
  "message": "..."
}
```

Validation: title is required. Returns 400 if missing, 404 if note not found.

---

## Database structure

The `notes.db.json` file stores all notes as an array. Each note looks like:

```json
{
  "id": 1,
  "title": "My note",
  "content": "Note body here",
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T11:00:00.000Z"
}
```

`updatedAt` is automatically updated whenever you edit a note.

---

## Features

- View all notes in a responsive grid
- Create new notes with title and content
- Edit any note (updatedAt refreshes automatically)
- Delete with a confirmation popup so you don't accidentally lose a note
- Click on a note card to open the full view
- Search bar that filters by title and content as you type
- Shows a loading spinner while fetching
- Empty state messages (different one for search vs no notes at all)

---

## Folder structure

```
backend/notes-api/
├── server.js                 - starts the server on port 5000
├── .env                      - environment variables
├── notes.db.json             - auto-created, stores all notes
└── src/
    ├── app.js                - express setup, cors, error handler
    ├── db/database.js        - read/write helpers for the JSON file
    ├── controllers/
    │   └── notesController.js - all the CRUD logic
    ├── routes/
    │   └── notes.js          - route definitions
    └── middleware/
        └── validation.js     - checks title is not empty

frontend/notes-ui/
├── vite.config.js            - proxies /api to localhost:5000
└── src/
    ├── App.jsx               - main component, holds all state
    ├── api/notesApi.js       - axios calls to the backend
    └── components/
        ├── Header.jsx
        ├── SearchBar.jsx
        ├── NoteCard.jsx
        ├── NoteForm.jsx      - used for both create and edit
        ├── NoteDetail.jsx
        ├── DeleteModal.jsx
        ├── EmptyState.jsx
        └── Spinner.jsx
```

---

## Core task - bugs fixed

File: `core/buggy-code/debugging-assignment-fixed.js`

15 bugs fixed with comments explaining each one.
