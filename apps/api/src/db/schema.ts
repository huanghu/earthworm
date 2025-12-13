import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  email: text("email").unique().notNull(),
  password: text("password").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const learningSessions = pgTable("learning_sessions", {
  id: serial("id").primaryKey(),
  userId: serial("user_id").references(() => users.id),
  duration: serial("duration").notNull(),
  date: timestamp("date").notNull(),
});
