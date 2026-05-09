import { useEffect } from 'react';
import { usePatientsStore } from '@/store';

/**
 * Hook for patients data
 */
export const usePatients = (autoFetch: boolean = true) => {
  const store = usePatientsStore();

  useEffect(() => {
    if (autoFetch && store.patients.length === 0) {
      store.fetchPatients();
    }
  }, [autoFetch]);

  return store;
};
