import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";

export const messages = sqliteTable("messages", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  text: text("text").notNull(),
  username: text("username").notNull().notNull(),
  createdAt: integer("time").notNull(),
});