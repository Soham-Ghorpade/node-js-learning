const {pgTable,uuid,varchar} = require('drizzle-orm/pg-core');

const authorTable = pgTable('author', {
  id: uuid().primaryKey().defaultRandom(),
  firstname: varchar({ length: 100 }).notNull(),
  lastname: varchar({ length: 100 }),
  email: varchar({ length: 256 }).notNull().unique(),
});

module.exports = { authorTable };