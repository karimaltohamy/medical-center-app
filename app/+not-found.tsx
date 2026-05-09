import { View, Text } from 'react-native';
import { Link } from 'expo-router';
import { Screen } from '@/components/layout/Screen';
import { Button } from '@/components/ui/Button';

export default function NotFoundScreen() {
  return (
    <Screen>
      <View className="flex-1 items-center justify-center px-6">
        <Text className="text-6xl font-bold text-slate-300 dark:text-slate-700 mb-4">
          404
        </Text>
        <Text className="text-2xl font-semibold text-slate-900 dark:text-white mb-2">
          Page Not Found
        </Text>
        <Text className="text-slate-600 dark:text-slate-400 text-center mb-8">
          The page you're looking for doesn't exist.
        </Text>
        <Link href="/" asChild>
          <Button variant="primary">
            Go Home
          </Button>
        </Link>
      </View>
    </Screen>
  );
}
