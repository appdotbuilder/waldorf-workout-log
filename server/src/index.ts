
import { initTRPC } from '@trpc/server';
import { createHTTPServer } from '@trpc/server/adapters/standalone';
import 'dotenv/config';
import cors from 'cors';
import superjson from 'superjson';
import { z } from 'zod';

import { 
  createWorkoutInputSchema, 
  createExerciseInputSchema, 
  getWorkoutHistoryInputSchema 
} from './schema';
import { createWorkout } from './handlers/create_workout';
import { createExercise } from './handlers/create_exercise';
import { getWorkoutHistory } from './handlers/get_workout_history';
import { getWorkoutById } from './handlers/get_workout_by_id';
import { getRecentWorkouts } from './handlers/get_recent_workouts';

const t = initTRPC.create({
  transformer: superjson,
});

const publicProcedure = t.procedure;
const router = t.router;

const appRouter = router({
  healthcheck: publicProcedure.query(() => {
    return { status: 'ok', timestamp: new Date().toISOString() };
  }),
  
  // Workout management
  createWorkout: publicProcedure
    .input(createWorkoutInputSchema)
    .mutation(({ input }) => createWorkout(input)),
    
  createExercise: publicProcedure
    .input(createExerciseInputSchema)
    .mutation(({ input }) => createExercise(input)),
    
  getWorkoutHistory: publicProcedure
    .input(getWorkoutHistoryInputSchema.optional())
    .query(({ input }) => getWorkoutHistory(input)),
    
  getWorkoutById: publicProcedure
    .input(z.number())
    .query(({ input }) => getWorkoutById(input)),
    
  getRecentWorkouts: publicProcedure
    .input(z.number().int().positive().optional())
    .query(({ input }) => getRecentWorkouts(input)),
});

export type AppRouter = typeof appRouter;

async function start() {
  const port = process.env['SERVER_PORT'] || 2022;
  const server = createHTTPServer({
    middleware: (req, res, next) => {
      cors()(req, res, next);
    },
    router: appRouter,
    createContext() {
      return {};
    },
  });
  server.listen(port);
  console.log(`TRPC server listening at port: ${port}`);
}

start();
