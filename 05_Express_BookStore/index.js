require("dotenv/config")

const express = require('express');
const bookRouter = require('./routes/books.routes')
const app = express();

const PORT = 8000;

// In memory data store for books
// Middleware to parse JSON request bodies -->(plugein)
app.use(express.json());



// Route to get all books
app.use('/books', bookRouter);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});