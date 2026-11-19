import { z } from "zod";
import { insertUserSchema, users, verifications, bulkJobs } from "./schema";

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
  unauthorized: z.object({
    message: z.string(),
  }),
  paymentRequired: z.object({
    message: z.string(),
  }),
};

export const api = {
  auth: {
    login: {
      method: "POST" as const,
      path: "/api/auth/login",
      input: z.object({
        idToken: z.string(),
        email: z.string().email(),
      }),
      responses: {
        200: z.custom<typeof users.$inferSelect>(),
        401: errorSchemas.unauthorized,
      },
    },
    me: {
      method: "GET" as const,
      path: "/api/auth/me",
      responses: {
        200: z.custom<typeof users.$inferSelect>(),
        401: errorSchemas.unauthorized,
      },
    },
    apiKey: {
      method: "POST" as const,
      path: "/api/auth/api-key",
      responses: {
        200: z.object({ apiKey: z.string() }),
        401: errorSchemas.unauthorized,
      },
    },
  },
  verify: {
    single: {
      method: "POST" as const,
      path: "/api/verify/single",
      input: z.object({
        email: z.string().email(),
      }),
      responses: {
        200: z.object({
          email: z.string(),
          deliverable: z.boolean(),
          mailboxExists: z.boolean().nullable(),
          catchAll: z.boolean().nullable().optional(),
          checks: z.object({
            syntax: z.boolean(),
            disposable: z.boolean(),
            domain: z.boolean(),
            mx: z.boolean(),
            smtp: z.boolean(),
            mailboxExists: z.boolean().nullable(),
            catchAll: z.boolean().nullable().optional(),
          }),
          mxRecords: z.array(z.string()).optional(),
          smtpProvider: z.string().nullable().optional(),
          domainAge: z.number().nullable().optional(),
          creditsRemaining: z.number(),
        }),
        400: errorSchemas.validation,
        401: errorSchemas.unauthorized,
        402: errorSchemas.paymentRequired,
      },
    },
    bulk: {
      method: "POST" as const,
      path: "/api/verify/bulk",
      input: z.object({
        csvBase64: z.string(),
      }),
      responses: {
        200: z.object({
          jobId: z.number(),
          estimatedTime: z.number(),
        }),
        400: errorSchemas.validation,
        401: errorSchemas.unauthorized,
      },
    },
  },
  jobs: {
    get: {
      method: "GET" as const,
      path: "/api/verify/bulk/:id",
      responses: {
        200: z.object({
          id: z.number(),
          totalEmails: z.number(),
          processed: z.number(),
          status: z.string(),
          resultUrl: z.string().nullable(),
          deliverableYes: z.number(),
          deliverableNo: z.number(),
          deliverableMaybe: z.number(),
        }),
        404: errorSchemas.notFound,
      },
    },
    list: {
      method: "GET" as const,
      path: "/api/verify/bulk",
      responses: {
        200: z.array(z.custom<typeof bulkJobs.$inferSelect>()),
      },
    },
  },
  user: {
    upgrade: {
      method: "POST" as const,
      path: "/api/user/upgrade",
      input: z.object({
        tier: z.enum(["starter", "pro", "ultra"]),
      }),
      responses: {
        200: z.object({ checkoutUrl: z.string() }),
        401: errorSchemas.unauthorized,
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
