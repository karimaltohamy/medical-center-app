import { useEffect, useState } from 'react';
import { useRouter } from 'expo-router';
import { View } from 'react-native';
import { useAuth } from '@/hooks/useAuth';
import { Role } from '@/types/enums/Role';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';

export default function Index() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading } = useAuth();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Wait for next tick to ensure router is ready
    const timer = setTimeout(() => setIsReady(true), 0);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isReady || isLoading) return;

    if (!isAuthenticated || !user) {
      router.replace('/(auth)/login');
      return;
    }

    switch (user.role) {
      case Role.ADMIN:
        router.replace('/(admin)/dashboard');
        break;
      case Role.DOCTOR:
        router.replace('/(doctor)/dashboard');
        break;
      case Role.PATIENT:
        router.replace('/(patient)/dashboard');
        break;
      default:
        router.replace('/(auth)/login');
    }
  }, [isReady, isAuthenticated, user, isLoading]);

  return (
    <View className="flex-1 items-center justify-center bg-white dark:bg-slate-900">
      <LoadingSpinner size="large" text="Loading..." />
    </View>
  );
}
