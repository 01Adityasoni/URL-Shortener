import { PgTable , text , uuid , varchar ,timestamp, pgTable } from "drizzle-orm/pg-core";
import { usersTable } from "./user.model.js";

export const urlsTable = pgTable("urls", {
    id: uuid("id").primaryKey().defaultRandom(),
    shortCode: varchar('code' , { length: 10 }).notNull().unique(),
    targetURL: text('target_url').notNull(),
    userId: uuid('user_id').references(() => usersTable.id).notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').defaultNow().notNull(),
});
 