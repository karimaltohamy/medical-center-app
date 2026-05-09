import { useThemeStore } from '@/store';

/**
 * Hook for theme management
 */
export const useTheme = () => {
  const { isDarkMode, toggleTheme, setTheme } = useThemeStore();

  return {
    isDarkMode,
    toggleTheme,
    setTheme,
  };
};
