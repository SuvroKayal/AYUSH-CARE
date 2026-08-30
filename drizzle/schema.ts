import { index, int, mysqlEnum, mysqlTable, text, timestamp, uniqueIndex, varchar } from "drizzle-orm/mysql-core";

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

export const organizations = mysqlTable("organizations", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 160 }).notNull(),
  status: mysqlEnum("status", ["active", "inactive"]).default("active").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const facilities = mysqlTable("facilities", {
  id: int("id").autoincrement().primaryKey(),
  organizationId: int("organizationId").notNull().references(() => organizations.id),
  name: varchar("name", { length: 160 }).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, table => ({ organizationIdx: index("facilities_organization_idx").on(table.organizationId) }));

export const departments = mysqlTable("departments", {
  id: int("id").autoincrement().primaryKey(),
  facilityId: int("facilityId").notNull().references(() => facilities.id),
  name: varchar("name", { length: 120 }).notNull(),
}, table => ({ facilityIdx: index("departments_facility_idx").on(table.facilityId) }));

export const patients = mysqlTable("patients", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull().unique().references(() => users.id),
  organizationId: int("organizationId").notNull().references(() => organizations.id),
  synthetic: int("synthetic").default(1).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, table => ({ tenantIdx: index("patients_tenant_idx").on(table.organizationId) }));

export const appointments = mysqlTable("appointments", {
  id: int("id").autoincrement().primaryKey(),
  patientId: int("patientId").notNull().references(() => patients.id),
  facilityId: int("facilityId").notNull().references(() => facilities.id),
  departmentId: int("departmentId").notNull().references(() => departments.id),
  status: mysqlEnum("status", ["booked", "cancelled", "completed"]).default("booked").notNull(),
  startsAt: timestamp("startsAt").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, table => ({ patientIdx: index("appointments_patient_idx").on(table.patientId), facilityIdx: index("appointments_facility_idx").on(table.facilityId) }));

export const encounters = mysqlTable("encounters", {
  id: int("id").autoincrement().primaryKey(),
  appointmentId: int("appointmentId").notNull().references(() => appointments.id),
  patientId: int("patientId").notNull().references(() => patients.id),
  status: mysqlEnum("status", ["created", "waiting", "urgent", "assigned", "in_consultation", "completed", "cancelled", "expired"]).default("created").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, table => ({ patientIdx: index("encounters_patient_idx").on(table.patientId) }));

export const encounterTokens = mysqlTable("encounterTokens", {
  id: int("id").autoincrement().primaryKey(),
  encounterId: int("encounterId").notNull().unique().references(() => encounters.id),
  token: varchar("token", { length: 16 }).notNull(),
  priority: mysqlEnum("priority", ["normal", "urgent"]).default("normal").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, table => ({ tokenUnique: uniqueIndex("encounter_tokens_token_unique").on(table.token) }));

export const consents = mysqlTable("consents", {
  id: int("id").autoincrement().primaryKey(),
  patientId: int("patientId").notNull().references(() => patients.id),
  encounterId: int("encounterId").references(() => encounters.id),
  purpose: varchar("purpose", { length: 120 }).notNull(),
  status: mysqlEnum("status", ["granted", "withdrawn"]).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, table => ({ patientIdx: index("consents_patient_idx").on(table.patientId) }));

export const auditEvents = mysqlTable("auditEvents", {
  id: int("id").autoincrement().primaryKey(),
  actorUserId: int("actorUserId").references(() => users.id),
  organizationId: int("organizationId").references(() => organizations.id),
  facilityId: int("facilityId").references(() => facilities.id),
  action: varchar("action", { length: 80 }).notNull(),
  resourceType: varchar("resourceType", { length: 80 }).notNull(),
  resourceId: varchar("resourceId", { length: 80 }),
  requestId: varchar("requestId", { length: 80 }),
  result: mysqlEnum("result", ["success", "denied", "failure"]).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, table => ({ actorIdx: index("audit_events_actor_idx").on(table.actorUserId), resourceIdx: index("audit_events_resource_idx").on(table.resourceType, table.resourceId) }));

export type Organization = typeof organizations.$inferSelect;
export type Facility = typeof facilities.$inferSelect;
export type Department = typeof departments.$inferSelect;
export type Patient = typeof patients.$inferSelect;
export type Appointment = typeof appointments.$inferSelect;
export type Encounter = typeof encounters.$inferSelect;
export type EncounterToken = typeof encounterTokens.$inferSelect;
export type Consent = typeof consents.$inferSelect;
export type AuditEvent = typeof auditEvents.$inferSelect;