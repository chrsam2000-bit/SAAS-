import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { ZodError, type ZodSchema } from "zod";
import { AuthError } from "./auth";

/** Standard JSON success response. */
export function ok<T>(data: T, status = 200) {
  return NextResponse.json(data, { status });
}

/** Standard JSON error response. */
export function fail(message: string, status = 400, details?: unknown) {
  return NextResponse.json({ error: message, details }, { status });
}

/**
 * Parse and validate a request's JSON body against a Zod schema. Throws an
 * {@link HttpError} (400) with field details when validation fails.
 */
export async function parseBody<T>(
  request: Request,
  schema: ZodSchema<T>,
): Promise<T> {
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    throw new HttpError("Invalid JSON body", 400);
  }
  const result = schema.safeParse(raw);
  if (!result.success) {
    throw new HttpError("Validation failed", 400, flattenZodError(result.error));
  }
  return result.data;
}

export class HttpError extends Error {
  constructor(
    message: string,
    public status: number,
    public details?: unknown,
  ) {
    super(message);
    this.name = "HttpError";
  }
}

function flattenZodError(error: ZodError): Record<string, string> {
  const fieldErrors: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path.join(".") || "_";
    if (!fieldErrors[key]) fieldErrors[key] = issue.message;
  }
  return fieldErrors;
}

/**
 * Wrap an API route handler so thrown Auth/Http/Zod errors become tidy JSON
 * responses instead of unhandled 500s. Pass the dynamic-segment shape as the
 * type parameter for typed params, e.g. `handle<{ id: string }>(...)`.
 */
export function handle<P extends Record<string, string> = Record<string, never>>(
  fn: (request: Request, context: RouteContext<P>) => Promise<Response>,
) {
  return async (
    request: Request,
    context: RouteContext<P>,
  ): Promise<Response> => {
    try {
      return await fn(request, context);
    } catch (error) {
      if (error instanceof HttpError) {
        return fail(error.message, error.status, error.details);
      }
      if (error instanceof AuthError) {
        return fail(error.message, error.status);
      }
      if (error instanceof ZodError) {
        return fail("Validation failed", 400, flattenZodError(error));
      }
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        // Map common Prisma errors (e.g. from races that slip past pre-checks)
        // to sensible status codes instead of a generic 500.
        if (error.code === "P2002") {
          return fail("That value is already in use", 409);
        }
        if (error.code === "P2025") {
          return fail("Not found", 404);
        }
      }
      console.error("Unhandled API error:", error);
      return fail("Something went wrong", 500);
    }
  };
}

export interface RouteContext<P = Record<string, never>> {
  params: Promise<P>;
}
