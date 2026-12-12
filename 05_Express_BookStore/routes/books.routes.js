const express = require('express');
const router = express.Router();
const controllers = require('../controllers/book.controller')

router.get("/",controllers.getAllBooks)

router.get("/:id",controllers.getBookById)

router.post("/",controllers.createBook)

router.delete("/:id",controllers.deleteBook)

module.exports = router;