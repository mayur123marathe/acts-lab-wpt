const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

let books = [
  { id: 1, name: "The Great Gatsby", author: "F. Scott Fitzgerald", year: "1925", isbn: "9780743273565" }
];

// READ: Get all books
app.get('/api/books', (req, res) => res.json(books));

// CREATE: Add a new book
app.post('/api/books', (req, res) => {
  const newBook = { id: Date.now(), ...req.body };
  books.push(newBook);
  res.status(201).json(newBook);
});

// DELETE: Remove a book
app.delete('/api/books/:id', (req, res) => {
  books = books.filter(b => b.id !== parseInt(req.params.id));
  res.status(204).send();
});

// UPDATE: Edit a book
app.put('/api/books/:id', (req, res) => {
  const index = books.findIndex(b => b.id === parseInt(req.params.id));
  if (index !== -1) {
    books[index] = { ...books[index], ...req.body };
    res.json(books[index]);
  } else {
    res.status(404).send("Book not found");
  }
});

app.listen(5000, () => console.log("Server running on port 5000"));