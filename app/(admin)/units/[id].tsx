import { Screen } from '@/components/layout/Screen';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { useUnits } from '@/hooks/useUnits';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

export default function AdminUnitDetails() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { units } = useUnits();
  const unit = units.find((u) => u.id === id);

  if (!unit) {
    return (
      <Screen>
        <View className="flex-1 items-center justify-center">
          <Text className="text-slate-600 dark:text-slate-400">Unit not found</Text>
        </View>
      </Screen>
    );
  }

  return (
    <Screen scroll>
      <View className="p-4">
        <Animated.View entering={FadeInDown}>
          <Pressable onPress={() => router.back()} className="flex-row items-center mb-4">
            <Ionicons name="arrow-back" size={24} color="#0284C7" />
            <Text className="text-primary-500 font-semibold ml-2">Back</Text>
          </Pressable>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(100)}>
          <Card className="mb-4">
            <Text className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
              {unit.unitName}
            </Text>
            <Text className="text-primary-500 font-medium">{unit.category}</Text>
          </Card>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(200)}>
          <Card className="mb-4">
            <Text className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
              Unit Details
            </Text>
            <View className="gap-y-4">
              <View className="flex-row justify-between py-3 border-b border-slate-200 dark:border-slate-700">
                <Text className="text-slate-600 dark:text-slate-400">Floor</Text>
                <Text className="text-slate-900 dark:text-white font-semibold">
                  Floor {unit.floor}
                </Text>
              </View>
              <View className="flex-row justify-between py-3 border-b border-slate-200 dark:border-slate-700">
                <Text className="text-slate-600 dark:text-slate-400">Category</Text>
                <Text className="text-slate-900 dark:text-white font-semibold capitalize">
                  {unit.category.toLowerCase()}
                </Text>
              </View>
              <View className="flex-row justify-between py-3">
                <Text className="text-slate-600 dark:text-slate-400">Contact</Text>
                <Text className="text-slate-900 dark:text-white font-semibold">
                  {unit.contactNumber || 'Not provided'}
                </Text>
              </View>
            </View>
          </Card>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(300)}>
          <View className="flex-row gap-3">
            <Button
              variant="outline"
              onPress={() => router.push(`/(admin)/units/${unit.id}/edit`)}
              className="flex-1"
            >
              <View className="flex-row items-center">
                <Ionicons name="pencil-outline" size={20} color="#0284C7" />
                <Text className="ml-2 text-primary-500">Edit</Text>
              </View>
            </Button>
            <Button
              variant="danger"
              onPress={() => router.replace('/(admin)/units')}
              className="flex-1"
            >
              <View className="flex-row items-center">
                <Ionicons name="trash-outline" size={20} color="#FFFFFF" />
                <Text className="ml-2">Delete</Text>
              </View>
            </Button>
          </View>
        </Animated.View>

        <View className="h-6" />
      </View>
    </Screen>
  );
}
