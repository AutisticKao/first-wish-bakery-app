import { useState, useEffect } from 'react';

type Fetcher<T> = (...args: any[]) => Promise<{ data: T }>;

export function useFetch<T>(fetcher: Fetcher<T>, ...params: any[]) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetcher(...params);
        setData(response.data);
      } catch (err) {
        setError(err as Error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [fetcher, ...params]);

  return { data, loading, error };
}