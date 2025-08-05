
import { serial, text, pgTable, timestamp, numeric, integer, date } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

export const workoutsTable = pgTable('workouts', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  description: text('description'), // Nullable by default
  duration_minutes: integer('duration_minutes').notNull(),
  calories_burned: numeric('calories_burned', { precision: 8, scale: 2 }), // Nullable by default
  notes: text('notes'), // Nullable by default
  workout_date: date('workout_date').notNull(),
  created_at: timestamp('created_at').defaultNow().notNull(),
});

export const exercisesTable = pgTable('exercises', {
  id: serial('id').primaryKey(),
  workout_id: integer('workout_id').notNull().references(() => workoutsTable.id, { onDelete: 'cascade' }),
  name: text('name').notNull(),
  sets: integer('sets'), // Nullable by default
  reps: integer('reps'), // Nullable by default
  weight_kg: numeric('weight_kg', { precision: 6, scale: 2 }), // Nullable by default
  distance_km: numeric('distance_km', { precision: 8, scale: 3 }), // Nullable by default
  duration_minutes: integer('duration_minutes'), // Nullable by default
  notes: text('notes'), // Nullable by default
});

// Define relations
export const workoutsRelations = relations(workoutsTable, ({ many }) => ({
  exercises: many(exercisesTable),
}));

export const exercisesRelations = relations(exercisesTable, ({ one }) => ({
  workout: one(workoutsTable, {
    fields: [exercisesTable.workout_id],
    references: [workoutsTable.id],
  }),
}));

// TypeScript types for the table schemas
export type Workout = typeof workoutsTable.$inferSelect;
export type NewWorkout = typeof workoutsTable.$inferInsert;
export type Exercise = typeof exercisesTable.$inferSelect;
export type NewExercise = typeof exercisesTable.$inferInsert;

// Important: Export all tables and relations for proper query building
export const tables = { 
  workouts: workoutsTable, 
  exercises: exercisesTable 
};
