import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { protectedProcedure, publicProcedure, router } from "./_core/trpc";
import { principalFromUser } from "./services/authorization";
import { z } from "zod";
import { summarizeAfterIntake } from "./services/aiSummary";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    domainSession: protectedProcedure.query(({ ctx }) => ({
      authenticated: true,
      principal: principalFromUser(ctx.user),
      authorizationMode: "configured-role-required" as const,
    })),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  ai: router({
    summarize: protectedProcedure.input(z.object({
      answers: z.record(z.string().max(120), z.string().max(2_000)).refine(value => Object.keys(value).length <= 80, "Too many answer fields"),
      documentValues: z.record(z.string().max(120), z.string().max(2_000)).refine(value => Object.keys(value).length <= 80, "Too many document fields").optional(),
    })).mutation(({ input }) => summarizeAfterIntake(input.answers, input.documentValues ?? {})),
  }),

  // TODO: add feature routers here, e.g.
  // todo: router({
  //   list: protectedProcedure.query(({ ctx }) =>
  //     db.getUserTodos(ctx.user.id)
  //   ),
  // }),
});

export type AppRouter = typeof appRouter;
