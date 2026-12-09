const {books} = require('../models/books')
exports.getBookById = (req,res)=>{
    const bookId = parseInt(req.params.id);

    if (isNaN(bookId)) {
        return res
        .status(400)
        .json({error: "id must be a number"})
    }

    const book = books.find((e)=> e.id === bookId)
    if (!book){
        return res
        .status(404)
        .json({error: "Book not found"})

    }
    return res.json(book)
}

exports.getAllBooks = (req,res)=>{
    return res.json(books)
}

exports.createBook = (req,res)=>{
     const {title, author} = req.body;
    if (!title || title === ""){
        return res
        .status(400)
        .json({error: "Title is required"})
    }
    if (!author || author === ""){
        return res
        .status(400)
        .json({error: "Author is required"})
    }

    const id = books.length +1
    const newBook = {id,title,author}
    books.push(newBook)
    
    return res.status(201).json({message: "Book created Success",id})
}

exports.deleteBook = (req,res)=>{
    const bookId = parseInt(req.params.id);
    if (isNaN(bookId)) {
        return res
        .status(400)
        .json({error: "id must be a number"})
    }
    const indexToDelete = books.findIndex((e)=> e.id === bookId)
    if (indexToDelete < 0){
        return res
        .status(404)
        .json({error: "Book not found"})

    }
    books.splice(indexToDelete,1)
    return res.status(200).json({"message":"Book deleted"})
}