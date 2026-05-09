import { useEffect } from 'react';
import { useReportsStore } from '@/store';

/**
 * Hook for reports data
 */
export const useReports = (autoFetch: boolean = true) => {
  const store = useReportsStore();

  useEffect(() => {
    if (autoFetch && store.reports.length === 0) {
      store.fetchReports();
    }
  }, [autoFetch]);

  return store;
};
