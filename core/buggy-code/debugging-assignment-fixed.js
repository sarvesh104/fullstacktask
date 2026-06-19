const express = require("express");
const app = express();

app.use(express.json());

const users = [
  { id: 1, name: "Amit", email: "amit@test.com" },
  { id: 2, name: "Riya", email: "riya@test.com" }
];

const notes = [
  { id: 1, title: "Note 1", content: "Content 1", userId: 1 },
  { id: 2, title: "Note 2", content: "Content 2", userId: 2 }
];

app.get("/users", (req, res) => {
  const allUsers = users;
  res.send(allUsers); // was sending 'userList' which doesn't exist, variable is called allUsers
});

app.get("/users/:id", (req, res) => {
  const id = Number(req.params.id); // req.params.id is always a string, e.g. "1" not 1, so === never matched
  const user = users.find(u => u.id === id);
  res.send(user);
});

function getUserById(id) {
  const user = users.find(u => u.id === id);
  return user; // was missing return, so function always gave undefined
}

app.get("/notes/count", (req, res) => {
  const total = notes.length; // typo: lenght -> length
  res.send({ total });
});

// added fetchExternalData as an actual async function so the endpoint doesn't crash
async function fetchExternalData() {
  return { data: "external data" };
}

app.get("/external-data", async (req, res) => {
  const data = await fetchExternalData(); // was missing await, also the function wasn't defined anywhere
  res.send(data);
});

app.get("/notes", (req, res) => {
  if (notes.length === 0) { // was: if (notes = []) which is an assignment, not a comparison
    console.log("No notes found");
  }
  res.send(notes);
});

function generateNoteId() {
  return Math.floor(Math.random() * 1000); // added Math.floor so we get a whole number, not a float
}

app.post("/notes", (req, res) => {
  const { title, content, userId } = req.body;

  if (!title || !content) { // was && so it only rejected when BOTH were missing, should be ||
    return res.status(400).send("Invalid input");
  }

  const newNote = {
    id: generateNoteId(), // was just 'generateNoteId' without () so it was assigning the function itself, not calling it
    title: title,
    content: content,
    userId: userId
  };

  notes.push(newNote);
  res.status(201).send(newNote);
});

app.delete("/notes/:id", (req, res) => {
  const id = Number(req.params.id); // same string vs number issue as above
  const noteIndex = notes.findIndex(n => n.id === id);

  if (noteIndex === -1) { // added this check, without it splice(-1, 1) deletes the last note by mistake
    return res.status(404).send({ message: "Note not found" });
  }

  notes.splice(noteIndex, 1);
  res.send({ message: "Note deleted" });
});

app.put("/users/:id", (req, res) => {
  const id = req.params.id;
  const { name } = req.body;

  const user = users.find(u => u.id == id);
  if (!user) {
    return res.status(404).send({ message: "User not found" });
  }
  user.name = name; // was 'username' which is undefined, the destructured variable is called 'name'

  res.send(user);
});

app.get("/user-notes/:userId", (req, res) => {
  const userId = req.params.userId;
  const userNotes = notes.filter(n => n.userId === Number(userId)); // was n.userId = userId which is assignment inside filter, always true
  res.send(userNotes);
});

app.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (email === "admin@test.com" && password === "123456") { // was || so someone with just the right email could log in without password
    res.send({ message: "Login successful" });
  } else {
    res.send({ message: "Invalid credentials" });
  }
});

app.get("/profile/:id", (req, res) => {
  const id = Number(req.params.id);
  const user = users.find(u => u.id === id); // was .filter which returns an array, .name on array is undefined
  if (!user) {
    return res.status(404).send({ message: "User not found" });
  }
  res.send(user.name);
});

app.post("/sum", (req, res) => {
  const { a, b } = req.body;
  const total = Number(a) + Number(b); // req.body values come in as strings, "1" + "2" = "12" not 3
  res.send({ total });
});

app.listen(3000, () => {
  console.log("Server running on port 3000"); // was saying port 5000 but actually listening on 3000
});
