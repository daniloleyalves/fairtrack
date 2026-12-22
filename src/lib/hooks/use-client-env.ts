'use client';

import { useQuery } from '@tanstack/react-query';
import { apiGet } from '@/lib/api-fetch';
import { clientEnvSchema } from '@/lib/services/client-env-schema';

export function useClientEnv() {
  const result = useQuery({
    queryKey: ['client-env'],
    queryFn: () => apiGet('/api/client-env', clientEnvSchema),
    staleTime: 60_000,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });

  return {
    env: result.data,
    isLoading: result.isPending,
    error: result.error ?? undefined,
  };
}
