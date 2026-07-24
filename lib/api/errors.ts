import { ZodError } from "zod";
import { formatZodError } from "@/validators/common";

export class AppError extends Error {
  statusCode: number;
  code: string;
  errors?: unknown[];

  constructor(
    message: string,
    statusCode = 400,
    code = "APP_ERROR",
    errors?: unknown[]
  ) {
    super(message);
    this.name = "AppError";
    this.statusCode = statusCode;
    this.code = code;
    this.errors = errors;
  }
}

/**
 * Global error mapping (Zod, Mongoose, AppError).
 */
export function toAppError(error: unknown): AppError {
  if (error instanceof AppError) return error;

  if (error instanceof ZodError) {
    return new AppError("Validation failed", 400, "VALIDATION_ERROR", formatZodError(error));
  }

  if (error instanceof Error) {
    return new AppError(error.message, 500, "INTERNAL_ERROR");
  }

  return new AppError("Unknown error", 500, "INTERNAL_ERROR");
}
