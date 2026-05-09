import { useState, useCallback } from 'react';
import { ApiClient } from '../api/client';

export function useApi() {
  const [client, setClient] = useState<ApiClient | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const setToken = useCallback((token: string) => {
    if (token) {
      setClient(new ApiClient(token));
      setError(null);
    } else {
      setClient(null);
      setError(null);
    }
  }, []);

  const execute = useCallback(async <T>(apiCall: () => Promise<T>): Promise<T | null> => {
    if (!client) {
      setError('Токен не задан');
      return null;
    }

    setLoading(true);
    setError(null);

    try {
      const result = await apiCall();
      return result;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Произошла ошибка';
      setError(message);
      return null;
    } finally {
      setLoading(false);
    }
  }, [client]);

  return { client, loading, error, setToken, execute, isReady: !!client };
}