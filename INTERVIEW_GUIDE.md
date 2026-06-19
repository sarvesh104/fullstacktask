# Project Walkthrough & Interview Guide

Personal notes for explaining this project in an interview.

---

## How to explain the project in 1-2 minutes

> "I built a notes management app where you can create, edit, delete and search through notes. The frontend is in React and the backend is an Express REST API. I stored the data in a JSON file using Node's fs module to keep things simple without needing to install a database. The two apps run on different ports and I used Vite's proxy feature so the frontend can talk to the backend without any CORS issues."

---

## Walkthrough order (for a live demo)

1. Open http://localhost:3000 — show the empty state
2. Click "New Note" — fill in title and content, hit Create
3. Show the note card appears in the grid
4. Click the card to open the detail view
5. Click Edit — change the title, save — show updatedAt changed
6. Create 2-3 more notes, then type in the search bar to filter
7. Delete a note — show the confirmation popup first
8. Try creating a note with no title — show the validation error

---

## Questions they'll likely ask

### "Walk me through how a note gets created"

When you click Create, React calls `createNote()` in `notesApi.js` which sends a POST request to `/api/notes`. Express receives it, runs the `validateNote` middleware first (checks title isn't empty), then the controller reads `notes.db.json`, pushes the new note with an auto-incremented id and current timestamp, writes the file back, and returns the new note as JSON. React then adds it to the local state so the UI updates without refreshing.

---

### "What is a REST API?"

An API that uses standard HTTP methods to do operations on data. GET to read, POST to create, PUT to update, DELETE to remove. Each URL represents a resource — `/api/notes` is all notes, `/api/notes/1` is note with id 1.

---

### "What is middleware in Express?"

A function that runs before your route handler. You can have multiple ones chained. In this project `validateNote` runs before `createNote` and `updateNote` — if the title is missing it sends back a 400 error and the controller never runs. Express's own `express.json()` is also middleware, it parses the JSON body so you can use `req.body`.

---

### "Why did you use a JSON file instead of a real database?"

For this project size it's fine. A JSON file is readable, needs zero setup, and shows the same CRUD concepts. If this were a production app with many users I'd switch to PostgreSQL or MongoDB — a JSON file has no indexing, gets slow with lots of records, and has concurrency issues if multiple requests write at the same time.

---

### "What is CORS and why does it happen?"

CORS is a browser security rule. When your frontend (`localhost:3000`) tries to fetch from a different origin (`localhost:5000`), the browser blocks it by default. You fix it either by adding the `cors()` package in Express to allow the requests, or by proxying through Vite (which I did — Vite forwards `/api` requests to port 5000 so from the browser's view it's the same origin).

---

### "What is the difference between `==` and `===` in JavaScript?"

`===` checks value AND type, `==` converts types first. `"1" === 1` is false but `"1" == 1` is true. This caused a real bug in the debugging task — `req.params.id` from Express is always a string like `"1"`, but the note ids were numbers. Using `===` meant they never matched, so it returned 404 for every note. Fixed it with `Number(req.params.id)`.

---

### "Explain useState and useEffect in React"

`useState` holds a value that can change — when you update it React re-renders the component. `useEffect` runs side effects like API calls. You give it a dependency array — it only re-runs when those values change. In this project I use `useEffect` to fetch notes whenever the search text changes. I added a 300ms debounce inside it so it doesn't fire an API call on every single keystroke.

---

### "What HTTP status codes did you use?"

- `200` — default success for GET and DELETE
- `201` — returned after creating a note (Created)
- `400` — validation failed (title is empty)
- `404` — note id doesn't exist in the file
- `500` — unhandled server error (caught by the global error handler in app.js)

---

### "What is async/await?"

Async/await is syntax sugar over Promises. Instead of chaining `.then()` you write code that looks synchronous but doesn't block. `await` pauses execution until the Promise resolves. In the frontend all the API calls use async/await — if the request fails it throws an error which I catch with try/catch and show an error message to the user.

---

### "How does search work?"

The search input has a 300ms debounce using `setTimeout` inside `useEffect`. When the timer fires it calls `GET /api/notes?search=keyword`. In the backend the controller lowercases both the search term and the note fields and uses `.includes()` to filter. This handles case-insensitive matching — searching "hello" will also find notes with "Hello" or "HELLO".

---

### "What bugs did you fix in the debugging task?"

Some examples I can explain quickly:

- **Wrong variable name** — `res.send(userList)` but the variable was called `allUsers`
- **String vs number** — `req.params.id` is always a string but ids are numbers, `===` never matched
- **Assignment in if** — `if (notes = [])` assigns empty array instead of comparing, always false
- **Wrong logical operator** — `!title && !content` meant both had to be missing, should be `||`
- **Function not called** — `const newId = generateNoteId` stored the function itself, needed `generateNoteId()`
- **filter vs find** — `.filter()` returns an array so `.name` on it is always undefined, needed `.find()`
- **OR instead of AND in login** — `email === x || password === y` means you can log in with just a matching email and any password

---

### "How would you improve this if you had more time?"

- Add a proper database like PostgreSQL
- Add user authentication (login/signup) so notes are private
- Add tags or categories to organize notes
- Auto-save while typing so you don't lose work
- Add pagination for when there are lots of notes
- Write tests using Jest

---

## Things to remember during the interview

- The database file is `notes.db.json` inside `backend/notes-api/`
- The Vite proxy is set in `vite.config.js` — `target: 'http://localhost:5000'`
- `validateNote` in `middleware/validation.js` is what sends the 400 error
- All state lives in `App.jsx` — child components receive data as props and call handlers passed down from App
- `updatedAt` is updated in the controller every time a PUT request succeeds
