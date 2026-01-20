import { ApiErrorResponse } from '@/lib/shared/types/api-response.type';
import { useRef, useState } from 'react';

export function useTestConnection() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  const testConnection = async (connectionString: string): Promise<boolean> => {
    // Cancel any pending request
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    // Create new abort controller
    abortControllerRef.current = new AbortController();

    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/v1.0/postgres/connection', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ connectionString }),
        signal: abortControllerRef.current.signal,
      });

      if (response.ok) {
        return true;
      } else {
        const errorData: ApiErrorResponse = await response.json();
        setError(errorData.error);
        return false;
      }
    } catch (err) {
      // Don't set error if request was aborted
      if (err instanceof Error && err.name === 'AbortError') {
        return false;
      }
      const errorMessage =
        err instanceof Error ? err.message : 'Failed to connect';
      setError(errorMessage);
      return false;
    } finally {
      setLoading(false);
    }
  };

  return { testConnection, loading, error };
}
