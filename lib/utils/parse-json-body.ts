import { ApiErrorResponse } from '@/lib/shared/types/api-response.type';
import { NextRequest, NextResponse } from 'next/server';
import { ZodError, ZodSchema } from 'zod';

type ParseResult<T> =
  | { success: true; data: T }
  | { success: false; response: NextResponse<ApiErrorResponse> };

/**
 * Safely parses the JSON body from a request and validates it against a Zod schema.
 * Returns either the parsed data or a NextResponse with appropriate error.
 */
export async function parseAndValidateBody<T>(
  request: NextRequest,
  schema: ZodSchema<T>
): Promise<ParseResult<T>> {
  let body: unknown;

  // Try to parse JSON from the request body
  try {
    const text = await request.text();
    if (!text || text.trim() === '') {
      return {
        success: false,
        response: NextResponse.json(
          {
            error: 'Request body is empty. Please provide a valid JSON body.',
          } satisfies ApiErrorResponse,
          { status: 400 }
        ),
      };
    }
    body = JSON.parse(text);
  } catch {
    return {
      success: false,
      response: NextResponse.json(
        {
          error: 'Invalid JSON format. Please provide a valid JSON body.',
        } satisfies ApiErrorResponse,
        { status: 400 }
      ),
    };
  }

  // Validate against schema
  try {
    const data = schema.parse(body);
    return { success: true, data };
  } catch (error: unknown) {
    if (error instanceof ZodError) {
      // Format all validation errors into a readable message
      const issues = error.issues.map((issue) => {
        const path = issue.path.length > 0 ? `${issue.path.join('.')}: ` : '';
        return `${path}${issue.message}`;
      });
      return {
        success: false,
        response: NextResponse.json(
          {
            error: `Validation failed: ${issues.join('; ')}`,
          } satisfies ApiErrorResponse,
          { status: 422 }
        ),
      };
    }
    return {
      success: false,
      response: NextResponse.json(
        { error: 'Validation failed' } satisfies ApiErrorResponse,
        { status: 422 }
      ),
    };
  }
}
