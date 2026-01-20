import { getDbClient } from '@/lib/server/postgresql/db';
import { tablesRequestSchema } from '@/lib/shared/schemas/api-request.schema';
import {
  ApiErrorResponse,
  ApiSuccessResponse,
} from '@/lib/shared/types/api-response.type';
import { formatErrorMessage } from '@/lib/utils/format-error';
import { parseAndValidateBody } from '@/lib/utils/parse-json-body';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  const parseResult = await parseAndValidateBody(request, tablesRequestSchema);

  if (!parseResult.success) {
    return parseResult.response;
  }

  const { connectionString } = parseResult.data;

  try {
    const client = await getDbClient(connectionString);

    const result = await client.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public' 
      ORDER BY table_name;
    `);

    await client.end();

    const tables = result.rows.map((row) => row.table_name as string);
    const response: ApiSuccessResponse<string[]> = { data: tables };
    return NextResponse.json(response, { status: 200 });
  } catch (error: unknown) {
    const errorMessage = formatErrorMessage(error, 'Failed to fetch tables');
    const response: ApiErrorResponse = { error: errorMessage };
    return NextResponse.json(response, { status: 500 });
  }
}
