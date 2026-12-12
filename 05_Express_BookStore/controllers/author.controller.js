// const {authorTable} = require('../models/author.models')
// const {db} = require('../db')

// exports.createAuthor = async(req, res) => {
//     const {name, bio} = req.body;
//     if (!name || name === ""){
//         return res
//         .status(400)
//         .json({error: "Name is required"})
//     }
//     const [result] = await db.insert(authorTable).values({
//         name,
//         bio
//     }).returning({id: authorTable.id})
//     return res.status(201).json({message: "Author created Success",id : result.id})
// }
