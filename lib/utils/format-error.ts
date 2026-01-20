import { ZodError } from 'zod';

/**
 * Formats errors into user-friendly messages
 * @param error - The error to format
 * @param fallbackMessage - Default message if error type is unknown
 * @returns A user-friendly error message
 */
export function formatErrorMessage(
  error: unknown,
  fallbackMessage: string
): string {
  if (error instanceof ZodError) {
    // Extract the first error message from Zod validation errors
    const firstError = error.issues[0];
    return firstError?.message || fallbackMessage;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return fallbackMessage;
}
