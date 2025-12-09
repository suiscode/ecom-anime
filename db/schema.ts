// lib/schema.ts
import {
  pgTable,
  serial,
  varchar,
  text,
  integer,
  boolean,
  timestamp,
  json,
} from "drizzle-orm/pg-core";

// Users table
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  name: varchar("name", { length: 255 }),
  role: varchar("role", { length: 50 }).notNull().default("customer"),
  created_at: timestamp("created_at").defaultNow().notNull(),
});

// Products table
export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  sku: varchar("sku", { length: 100 }).notNull().unique(),
  title: varchar("title", { length: 512 }).notNull(),
  description: text("description"),
  published: boolean("published").default(false),
  created_at: timestamp("created_at").defaultNow().notNull(),
});

// Product variants
export const product_variants = pgTable("product_variants", {
  id: serial("id").primaryKey(),
  product_id: integer("product_id")
    .references(() => products.id)
    .notNull(),
  sku: varchar("sku", { length: 150 }).notNull().unique(),
  price_cents: integer("price_cents").notNull(),
  inventory_quantity: integer("inventory_quantity").default(0),
  options: json("options"), // e.g. {size: 'L', color: 'Black'}
  created_at: timestamp("created_at").defaultNow().notNull(),
});

// Product images
export const product_images = pgTable("product_images", {
  id: serial("id").primaryKey(),
  product_id: integer("product_id")
    .references(() => products.id)
    .notNull(),
  url: text("url").notNull(),
  alt: varchar("alt", { length: 512 }),
  position: integer("position").default(0),
});

// Carts
export const carts = pgTable("carts", {
  id: serial("id").primaryKey(),
  user_id: integer("user_id").references(() => users.id),
  session_id: varchar("session_id", { length: 255 }),
  created_at: timestamp("created_at").defaultNow().notNull(),
  updated_at: timestamp("updated_at"),
});

// Cart items
export const cart_items = pgTable("cart_items", {
  id: serial("id").primaryKey(),
  cart_id: integer("cart_id")
    .references(() => carts.id)
    .notNull(),
  variant_id: integer("variant_id")
    .references(() => product_variants.id)
    .notNull(),
  quantity: integer("quantity").notNull().default(1),
  price_cents: integer("price_cents").notNull(),
});

// Orders
export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  user_id: integer("user_id").references(() => users.id),
  status: varchar("status", { length: 50 }).notNull().default("pending"),
  total_cents: integer("total_cents").notNull(),
  currency: varchar("currency", { length: 10 }).default("MNT"),
  shipping_address: json("shipping_address"),
  billing_address: json("billing_address"),
  payment_status: varchar("payment_status", { length: 50 }),
  created_at: timestamp("created_at").defaultNow().notNull(),
});

// Order items
export const order_items = pgTable("order_items", {
  id: serial("id").primaryKey(),
  order_id: integer("order_id")
    .references(() => orders.id)
    .notNull(),
  variant_id: integer("variant_id")
    .references(() => product_variants.id)
    .notNull(),
  quantity: integer("quantity").notNull(),
  price_cents: integer("price_cents").notNull(),
});
