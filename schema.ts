import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, boolean } from "drizzle-orm/mysql-core";
import { relations } from "drizzle-orm";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Tabela de usuários do jogo (nick + senha para login)
 */
export const gameUsers = mysqlTable("game_users", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  gameNickname: varchar("gameNickname", { length: 255 }).notNull().unique(),
  password: varchar("password", { length: 255 }).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type GameUser = typeof gameUsers.$inferSelect;
export type InsertGameUser = typeof gameUsers.$inferInsert;

/**
 * Tabela de amigos
 */
export const friendships = mysqlTable("friendships", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  friendId: int("friendId").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Friendship = typeof friendships.$inferSelect;
export type InsertFriendship = typeof friendships.$inferInsert;

/**
 * Tabela de paletas de cores
 */
export const colorPalettes = mysqlTable("color_palettes", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  isPublic: boolean("isPublic").default(false).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type ColorPalette = typeof colorPalettes.$inferSelect;
export type InsertColorPalette = typeof colorPalettes.$inferInsert;

/**
 * Tabela de cores em uma paleta
 */
export const paletteColors = mysqlTable("palette_colors", {
  id: int("id").autoincrement().primaryKey(),
  paletteId: int("paletteId").notNull(),
  hexColor: varchar("hexColor", { length: 7 }).notNull(),
  colorName: varchar("colorName", { length: 255 }),
  order: int("order").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type PaletteColor = typeof paletteColors.$inferSelect;
export type InsertPaletteColor = typeof paletteColors.$inferInsert;

/**
 * Tabela de texturas de tutoriais
 */
export const tutorialTextures = mysqlTable("tutorial_textures", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull().unique(),
  filename: varchar("filename", { length: 255 }).notNull(),
  description: text("description"),
  category: varchar("category", { length: 100 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type TutorialTexture = typeof tutorialTextures.$inferSelect;
export type InsertTutorialTexture = typeof tutorialTextures.$inferInsert;

/**
 * Tabela de cores de texturas
 */
export const textureColors = mysqlTable("texture_colors", {
  id: int("id").autoincrement().primaryKey(),
  textureId: int("textureId").notNull(),
  hexColor: varchar("hexColor", { length: 7 }).notNull(),
  order: int("order").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type TextureColor = typeof textureColors.$inferSelect;
export type InsertTextureColor = typeof textureColors.$inferInsert;

/**
 * Tabela de cores coletadas pelo usuário
 */
export const collectedColors = mysqlTable("collected_colors", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  hexColor: varchar("hexColor", { length: 7 }).notNull(),
  source: varchar("source", { length: 255 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type CollectedColor = typeof collectedColors.$inferSelect;
export type InsertCollectedColor = typeof collectedColors.$inferInsert;

/**
 * Tabela de compartilhamento de paletas
 */
export const sharedPalettes = mysqlTable("shared_palettes", {
  id: int("id").autoincrement().primaryKey(),
  paletteId: int("paletteId").notNull(),
  sharedWithUserId: int("sharedWithUserId").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type SharedPalette = typeof sharedPalettes.$inferSelect;
export type InsertSharedPalette = typeof sharedPalettes.$inferInsert;

/**
 * Tabela de tutoriais favoritos
 */
export const favoriteTutorials = mysqlTable("favorite_tutorials", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  tutorialId: int("tutorialId").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type FavoriteTutorial = typeof favoriteTutorials.$inferSelect;
export type InsertFavoriteTutorial = typeof favoriteTutorials.$inferInsert;

/**
 * Tabela de comentários em tutoriais
 */
export const tutorialComments = mysqlTable("tutorial_comments", {
  id: int("id").autoincrement().primaryKey(),
  tutorialId: int("tutorialId").notNull(),
  userId: int("userId").notNull(),
  comment: text("comment").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type TutorialComment = typeof tutorialComments.$inferSelect;
export type InsertTutorialComment = typeof tutorialComments.$inferInsert;
