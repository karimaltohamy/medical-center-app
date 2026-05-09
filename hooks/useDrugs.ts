import { useEffect } from 'react';
import { useDrugsStore } from '@/store';

/**
 * Hook for drugs data
 */
export const useDrugs = (autoFetch: boolean = true) => {
  const store = useDrugsStore();

  useEffect(() => {
    if (autoFetch && store.drugs.length === 0) {
      store.fetchDrugs();
    }
  }, [autoFetch]);

  return store;
};
