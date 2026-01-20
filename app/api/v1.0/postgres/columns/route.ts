import { getDbClient } from '@/lib/server/postgresql/db';
import { columnsRequestSchema } from '@/lib/shared/schemas/api-request.schema';
import {
  ApiErrorResponse,
  ApiSuccessResponse,
} from '@/lib/shared/types/api-response.type';
import { TableColumn } from '@/lib/shared/types/table-column.type';
import { formatErrorMessage } from '@/lib/utils/format-error';
import { parseAndValidateBody } from '@/lib/utils/parse-json-body';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  const parseResult = await parseAndValidateBody(request, columnsRequestSchema);

  if (!parseResult.success) {
    return parseResult.response;
  }

  const { connectionString, tableName } = parseResult.data;

  try {
    const client = await getDbClient(connectionString);

    const result = await client.query(
      `
      SELECT column_name, data_type 
      FROM information_schema.columns 
      WHERE table_schema = 'public' AND table_name = $1
      ORDER BY ordinal_position;
    `,
      [tableName]
    );

    await client.end();

    const columns: TableColumn[] = result.rows.map((row) => ({
      name: row.column_name as string,
      type: row.data_type as string,
    }));

    const response: ApiSuccessResponse<TableColumn[]> = { data: columns };
    return NextResponse.json(response, { status: 200 });
  } catch (error: unknown) {
    const errorMessage = formatErrorMessage(error, 'Failed to fetch columns');
    const response: ApiErrorResponse = { error: errorMessage };
    return NextResponse.json(response, { status: 500 });
  }
}
