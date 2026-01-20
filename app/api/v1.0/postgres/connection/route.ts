import { getDbClient } from '@/lib/server/postgresql/db';
import { connectionRequestSchema } from '@/lib/shared/schemas/api-request.schema';
import {
  ApiErrorResponse,
  ApiSuccessResponse,
} from '@/lib/shared/types/api-response.type';
import { formatErrorMessage } from '@/lib/utils/format-error';
import { parseAndValidateBody } from '@/lib/utils/parse-json-body';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  const parseResult = await parseAndValidateBody(
    request,
    connectionRequestSchema
  );

  if (!parseResult.success) {
    return parseResult.response;
  }

  const { connectionString } = parseResult.data;

  try {
    const client = await getDbClient(connectionString);
    await client.end();

    const response: ApiSuccessResponse<Record<string, never>> = { data: {} };
    return NextResponse.json(response, { status: 200 });
  } catch (error: unknown) {
    const errorMessage = formatErrorMessage(error, 'Failed to connect');
    const response: ApiErrorResponse = { error: errorMessage };
    return NextResponse.json(response, { status: 500 });
  }
}
