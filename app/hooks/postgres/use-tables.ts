import {
  ApiErrorResponse,
  ApiSuccessResponse,
} from '@/lib/shared/types/api-response.type';
import { useCallback, useRef, useState } from 'react';

export function useTables() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [tables, setTables] = useState<string[]>([]);
  const abortControllerRef = useRef<AbortController | null>(null);

  const fetchTables = useCallback(
    async (connectionString: string): Promise<string[]> => {
      // Cancel any pending request
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }

      // Create new abort controller
      abortControllerRef.current = new AbortController();

      setLoading(true);
      setError(null);

      try {
        const response = await fetch('/api/v1.0/postgres/tables', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ connectionString }),
          signal: abortControllerRef.current.signal,
        });

        if (response.ok) {
          const data: ApiSuccessResponse<string[]> = await response.json();
          setTables(data.data);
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
          err instanceof Error ? err.message : 'Failed to fetch tables';
        setError(errorMessage);
        return [];
      } finally {
        setLoading(false);
      }
    },
    []
  );

  return { fetchTables, tables, loading, error };
}
