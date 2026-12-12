const { pgTable , uuid , varchar , text} = require("drizzle-orm/pg-core");
const{authorTable} = require('./author.model.js')

const booksTable = pgTable("books", {
  id: uuid().primaryKey().defaultRandom(),
  title: varchar({ length: 100 }).notNull(),
  description: text(),
  authorId: uuid().notNull().references(()=> authorTable.id)
})

module.exports = { booksTable };