
import { z } from 'zod';

// Workout schema
export const workoutSchema = z.object({
  id: z.number(),
  name: z.string(),
  description: z.string().nullable(),
  duration_minutes: z.number().int(),
  calories_burned: z.number().nullable(),
  notes: z.string().nullable(),
  workout_date: z.coerce.date(),
  created_at: z.coerce.date()
});

export type Workout = z.infer<typeof workoutSchema>;

// Exercise schema
export const exerciseSchema = z.object({
  id: z.number(),
  workout_id: z.number(),
  name: z.string(),
  sets: z.number().int().nullable(),
  reps: z.number().int().nullable(),
  weight_kg: z.number().nullable(),
  distance_km: z.number().nullable(),
  duration_minutes: z.number().int().nullable(),
  notes: z.string().nullable()
});

export type Exercise = z.infer<typeof exerciseSchema>;

// Input schema for creating workouts
export const createWorkoutInputSchema = z.object({
  name: z.string().min(1),
  description: z.string().nullable().optional(),
  duration_minutes: z.number().int().positive(),
  calories_burned: z.number().positive().nullable().optional(),
  notes: z.string().nullable().optional(),
  workout_date: z.coerce.date().optional() // Defaults to today if not provided
});

export type CreateWorkoutInput = z.infer<typeof createWorkoutInputSchema>;

// Input schema for creating exercises
export const createExerciseInputSchema = z.object({
  workout_id: z.number(),
  name: z.string().min(1),
  sets: z.number().int().positive().nullable().optional(),
  reps: z.number().int().positive().nullable().optional(),
  weight_kg: z.number().positive().nullable().optional(),
  distance_km: z.number().positive().nullable().optional(),
  duration_minutes: z.number().int().positive().nullable().optional(),
  notes: z.string().nullable().optional()
});

export type CreateExerciseInput = z.infer<typeof createExerciseInputSchema>;

// Workout with exercises schema for complete workout data
export const workoutWithExercisesSchema = z.object({
  id: z.number(),
  name: z.string(),
  description: z.string().nullable(),
  duration_minutes: z.number().int(),
  calories_burned: z.number().nullable(),
  notes: z.string().nullable(),
  workout_date: z.coerce.date(),
  created_at: z.coerce.date(),
  exercises: z.array(exerciseSchema)
});

export type WorkoutWithExercises = z.infer<typeof workoutWithExercisesSchema>;

// Query schema for workout history filtering
export const getWorkoutHistoryInputSchema = z.object({
  limit: z.number().int().positive().optional(),
  offset: z.number().int().nonnegative().optional(),
  start_date: z.coerce.date().optional(),
  end_date: z.coerce.date().optional()
});

export type GetWorkoutHistoryInput = z.infer<typeof getWorkoutHistoryInputSchema>;
