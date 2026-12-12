const {booksTable} = require('../models/books.models')
const {db} = require('../db')
const {eq,ilike} = require('drizzle-orm')

exports.getBookById = async (req,res)=>{
    const id = req.params.id;

    const [book] = await db.
    select()
    .from(booksTable)
    .where(eq(booksTable.id, id))
    .limit(1)
    ;

    if (!book){
        return res
        .status(404)
        .json({error: "Book not found"})

    }
    return res.json(book)
}

exports.getAllBooks = async(req, res) => {
    const search = req.query.search;
    if (search){
        const books= await db
        .select()
        .from(booksTable)
        .where(ilike(booksTable.title, `%${search}%`));

        return res.json(books)
    }


    const books = await db.select().from(booksTable);
    return res.json(books)
}

exports.createBook = async(req, res) => {
    const {title,description, authorId} = req.body;
    if (!title || title === ""){
        return res
        .status(400)
        .json({error: "Title is required"})
    }
    const [result] = await db.insert(booksTable).values({
        title,
        description,
        authorId
    }).returning({id: booksTable.id})
    return res.status(201).json({message: "Book created Success",id : result.id})
}

exports.deleteBook = async (req, res) => {
    const id = req.params.id;
    await db.delete(booksTable).where(eq(booksTable.id, id))
    return res.status(200).json({"message":"Book deleted"})
}