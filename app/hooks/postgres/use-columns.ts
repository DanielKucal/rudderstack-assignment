import {
  ApiErrorResponse,
  ApiSuccessResponse,
} from '@/lib/shared/types/api-response.type';
import { TableColumn } from '@/lib/shared/types/table-column.type';
import { useCallback, useRef, useState } from 'react';

export function useColumns() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [columns, setColumns] = useState<TableColumn[]>([]);
  const abortControllerRef = useRef<AbortController | null>(null);

  const fetchColumns = useCallback(
    async (
      connectionString: string,
      tableName: string
    ): Promise<TableColumn[]> => {
      // Cancel any pending request
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }

      // Create new abort controller
      abortControllerRef.current = new AbortController();

      setLoading(true);
      setError(null);

      try {
        const response = await fetch('/api/v1.0/postgres/columns', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ connectionString, tableName }),
          signal: abortControllerRef.current.signal,
        });

        if (response.ok) {
          const data: ApiSuccessResponse<TableColumn[]> = await response.json();
          setColumns(data.data);
          return data.data;
        } else {
          const errorData: ApiErrorResponse = await response.json();
          setError(errorData.error);
          return [];
        }
      } catch (err) {
        // Don't set error if request was aborted
        if (err instanceof Error && err.name === 'AbortError') {
          return [];
        }
        const errorMessage =
          err instanceof Error ? err.message : 'Failed to fetch columns';
        setError(errorMessage);
        return [];
      } finally {
        setLoading(false);
      }
    },
    []
  );

  return { fetchColumns, columns, loading, error };
}
