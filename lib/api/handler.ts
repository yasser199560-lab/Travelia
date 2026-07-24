import type { NextRequest } from "next/server";
import { fail } from "./response";
import { AppError, toAppError } from "./errors";

type ApiHandlerFn = (
  request: NextRequest,
  context?: { params?: Promise<Record<string, string>> }
) => Promise<Response>;

/**
 * Shared API wrapper — security (CORS, rate limit, sanitize) wired in Steps 6–7.
 */
export function apiHandler(handler: ApiHandlerFn) {
  return async (
    request: NextRequest,
    context?: { params?: Promise<Record<string, string>> }
  ) => {
    try {
      return await handler(request, context);
    } catch (error) {
      const appError = toAppError(error);
      return fail(
        appError.message,
        appError.statusCode,
        appError.code,
        appError.errors
      );
    }
  };
}

export { AppError };
