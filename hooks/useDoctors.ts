import { useEffect } from 'react';
import { useDoctorsStore } from '@/store';

/**
 * Hook for doctors data
 */
export const useDoctors = (autoFetch: boolean = true) => {
  const store = useDoctorsStore();

  useEffect(() => {
    if (autoFetch && store.doctors.length === 0) {
      store.fetchDoctors();
    }
  }, [autoFetch]);

  return store;
};
