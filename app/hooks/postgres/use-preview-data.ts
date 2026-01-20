import {
  ApiErrorResponse,
  ApiSuccessResponse,
} from '@/lib/shared/types/api-response.type';
import { Mapping } from '@/lib/shared/types/mapping.type';
import { useCallback, useRef, useState } from 'react';

export function usePreviewData() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [previewData, setPreviewData] = useState<Record<string, unknown>[]>([]);
  const abortControllerRef = useRef<AbortController | null>(null);

  const fetchPreview = useCallback(
    async (
      connectionString: string,
      tableName: string,
      mappings: Mapping[]
    ): Promise<Record<string, unknown>[]> => {
      // Cancel any pending request
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }

      // Create new abort controller
      abortControllerRef.current = new AbortController();

      setLoading(true);
      setError(null);

      try {
        const response = await fetch('/api/v1.0/postgres/preview', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ connectionString, tableName, mappings }),
          signal: abortControllerRef.current.signal,
        });

        if (response.ok) {
          const data: ApiSuccessResponse<Record<string, unknown>[]> =
            await response.json();
          setPreviewData(data.data);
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
          err instanceof Error ? err.message : 'Failed to fetch preview';
        setError(errorMessage);
        return [];
      } finally {
        setLoading(false);
      }
    },
    []
  );

  return { fetchPreview, previewData, loading, error };
}
