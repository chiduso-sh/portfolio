import { index, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const messages = pgTable(
  "messages",
  {
    id: serial().primaryKey(),
    name: text().notNull(),
    email: text().notNull(),
    message: text().notNull(),
    ipHash: text("ip_hash").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    readAt: timestamp("read_at", { withTimezone: true }),
  },
  (table) => [index("messages_ip_hash_created_at_idx").on(table.ipHash, table.createdAt)],
);

export type Message = typeof messages.$inferSelect;
