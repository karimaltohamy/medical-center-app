import { useEffect } from 'react';
import { useUnitsStore } from '@/store';

/**
 * Hook for units data
 */
export const useUnits = (autoFetch: boolean = true) => {
  const store = useUnitsStore();

  useEffect(() => {
    if (autoFetch && store.units.length === 0) {
      store.fetchUnits();
    }
  }, [autoFetch]);

  return store;
};
