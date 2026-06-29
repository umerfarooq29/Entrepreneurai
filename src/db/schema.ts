import { pgTable, serial, text, timestamp, integer, jsonb, boolean, varchar } from "drizzle-orm/pg-core";

export const conversations = pgTable("conversations", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 255 }).notNull().default("New Conversation"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const messages = pgTable("messages", {
  id: serial("id").primaryKey(),
  conversationId: integer("conversation_id").notNull().references(() => conversations.id, { onDelete: "cascade" }),
  role: varchar("role", { length: 20 }).notNull(), // 'user' or 'assistant'
  content: text("content").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const businessPaths = pgTable("business_paths", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  category: varchar("category", { length: 100 }).notNull(),
  description: text("description").notNull(),
  requirements: text("requirements").notNull(),
  steps: jsonb("steps").notNull().$type<string[]>(),
  estimatedBudget: varchar("estimated_budget", { length: 100 }),
  timeline: varchar("timeline", { length: 100 }),
  legalConsiderations: text("legal_considerations"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const businessPlans = pgTable("business_plans", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  industry: varchar("industry", { length: 100 }).notNull(),
  businessModel: varchar("business_model", { length: 100 }).notNull(),
  targetMarket: text("target_market"),
  valueProposition: text("value_proposition"),
  revenueStreams: jsonb("revenue_streams").$type<string[]>(),
  marketingStrategy: text("marketing_strategy"),
  operationalPlan: text("operational_plan"),
  financialProjections: jsonb("financial_projections"),
  milestones: jsonb("milestones").$type<string[]>(),
  status: varchar("status", { length: 50 }).notNull().default("draft"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const documents = pgTable("documents", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  type: varchar("type", { length: 100 }).notNull(),
  content: text("content").notNull(),
  businessPlanId: integer("business_plan_id").references(() => businessPlans.id, { onDelete: "cascade" }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const legalChecks = pgTable("legal_checks", {
  id: serial("id").primaryKey(),
  documentId: integer("document_id").notNull().references(() => documents.id, { onDelete: "cascade" }),
  status: varchar("status", { length: 50 }).notNull(), // 'compliant', 'needs_review', 'non_compliant'
  score: integer("score").notNull(), // 0-100
  findings: jsonb("findings").$type<{ issue: string; severity: "high" | "medium" | "low"; suggestion: string }[]>(),
  checkedAt: timestamp("checked_at").defaultNow().notNull(),
});

export type Conversation = typeof conversations.$inferSelect;
export type Message = typeof messages.$inferSelect;
export type BusinessPath = typeof businessPaths.$inferSelect;
export type BusinessPlan = typeof businessPlans.$inferSelect;
export type Document = typeof documents.$inferSelect;
export type LegalCheck = typeof legalChecks.$inferSelect;
