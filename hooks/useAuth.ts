import { useAuthStore } from '@/store';

/**
 * Hook for authentication
 */
export const useAuth = () => {
  const { user, isAuthenticated, isLoading, error, login, logout, clearError } = useAuthStore();

  return {
    user,
    isAuthenticated,
    isLoading,
    error,
    login,
    logout,
    clearError,
  };
};
