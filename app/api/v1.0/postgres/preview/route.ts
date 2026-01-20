import { getDbClient } from '@/lib/server/postgresql/db';
import { previewRequestSchema } from '@/lib/shared/schemas/api-request.schema';
import {
  ApiErrorResponse,
  ApiSuccessResponse,
} from '@/lib/shared/types/api-response.type';
import { formatErrorMessage } from '@/lib/utils/format-error';
import { parseAndValidateBody } from '@/lib/utils/parse-json-body';
import { setNestedValue } from '@/lib/utils/set-nested-value';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  const parseResult = await parseAndValidateBody(request, previewRequestSchema);

  if (!parseResult.success) {
    return parseResult.response;
  }

  const { connectionString, tableName, mappings } = parseResult.data;
  const limit = 3;

  try {
    const client = await getDbClient(connectionString);

    const result = await client.query(
      `
      SELECT * FROM "${tableName}" LIMIT $1
    `,
      [limit]
    );

    await client.end();

    const transformedData = result.rows.map((row) => {
      const output: Record<string, unknown> = {};
      mappings.forEach((mapping) => {
        const value = row[mapping.sourceColumn];
        if (value !== undefined) {
          setNestedValue(output, mapping.targetField, value);
        }
      });
      return output;
    });

    const response: ApiSuccessResponse<Record<string, unknown>[]> = {
      data: transformedData,
    };
    return NextResponse.json(response, { status: 200 });
  } catch (error: unknown) {
    const errorMessage = formatErrorMessage(
      error,
      'Failed to generate preview'
    );
    const response: ApiErrorResponse = { error: errorMessage };
    return NextResponse.json(response, { status: 500 });
  }
}
