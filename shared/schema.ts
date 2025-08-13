import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

// API Health schema
export const apiHealthSchema = z.object({
  status: z.string(),
  timestamp: z.string(),
  uptime: z.number(),
  message: z.string(),
});

// Project data schema
export const projectDataSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  status: z.enum(["running", "stopped", "error"]),
  port: z.number(),
  framework: z.string(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type ApiHealth = z.infer<typeof apiHealthSchema>;
export type ProjectData = z.infer<typeof projectDataSchema>;
