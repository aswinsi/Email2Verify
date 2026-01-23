import { pgTable, text, serial, integer, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  email: text("email").unique().notNull(),
  firebaseUid: text("firebase_uid").unique().notNull(),
  apiKey: text("api_key").unique(),
  credits: integer("credits").default(100).notNull(),
  tier: text("tier").default("free").notNull(), // free, starter, pro, ultra
  dodoCustomerId: text("dodo_customer_id"),
  dodoSubscriptionId: text("dodo_subscription_id"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const verifications = pgTable("verifications", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id),
  email: text("email").notNull(),
  isValid: boolean("is_valid").notNull(),
  checks: jsonb("checks").$type<{
    syntax: boolean;
    disposable: boolean;
    domain: boolean;
    mx: boolean;
    smtp: boolean;
    mailboxExists: boolean | null;
    catchAll: boolean | null;
  }>().notNull(),
  score: integer("score").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const bulkJobs = pgTable("bulk_jobs", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id),
  totalEmails: integer("total_emails").notNull(),
  processed: integer("processed").default(0).notNull(),
  status: text("status").notNull(), // pending, processing, completed, failed
  resultUrl: text("result_url"),
  csvData: text("csv_data"),
  deliverableYes: integer("deliverable_yes").default(0).notNull(),
  deliverableNo: integer("deliverable_no").default(0).notNull(),
  deliverableMaybe: integer("deliverable_maybe").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const apiUsage = pgTable("api_usage", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id),
  endpoint: text("endpoint").notNull(),
  creditsUsed: integer("credits_used").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const disposableDomains = pgTable("disposable_domains", {
  id: serial("id").primaryKey(),
  domain: text("domain").unique().notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Zod Schemas
export const insertUserSchema = createInsertSchema(users).omit({ id: true, createdAt: true });
export const insertVerificationSchema = createInsertSchema(verifications).omit({ id: true, createdAt: true });
export const insertBulkJobSchema = createInsertSchema(bulkJobs).omit({ id: true, createdAt: true, processed: true, resultUrl: true });

export type InsertUser = z.infer<typeof insertUserSchema>;
export type InsertVerification = z.infer<typeof insertVerificationSchema>;
export type InsertBulkJob = z.infer<typeof insertBulkJobSchema>;

// Types
export type User = typeof users.$inferSelect;
export type Verification = typeof verifications.$inferSelect;
export type BulkJob = typeof bulkJobs.$inferSelect;
export type ApiUsage = typeof apiUsage.$inferSelect;
export type DisposableDomain = typeof disposableDomains.$inferSelect;
