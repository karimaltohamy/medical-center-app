import { FormField } from '@/components/forms/FormField';
import { Screen } from '@/components/layout/Screen';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { useUnitForm } from '@/hooks/useUnitForm';
import { useUnits } from '@/hooks/useUnits';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

export default function AdminCreateUnit() {
  const router = useRouter();
  const { fetchUnits } = useUnits();

  const {
    control,
    errors,
    isSubmitting,
    onSubmit,
    isEdit,
  } = useUnitForm({
    onSuccess: () => {
      fetchUnits();
      router.back();
    },
  });

  return (
    <Screen scroll>
      <View className="p-4">
        <Animated.View entering={FadeInDown}>
          <Pressable onPress={() => router.back()} className="flex-row items-center mb-4">
            <Ionicons name="arrow-back" size={24} color="#0284C7" />
            <Text className="text-primary-500 font-semibold ml-2">Back</Text>
          </Pressable>
          <Text className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
            Add New Unit
          </Text>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(100)}>
          <Card className="p-4 mb-4 gap-4">
            <FormField
              control={control}
              name="unitName"
              label="Unit Name"
              placeholder="e.g., Cardiology Department"
              error={errors.unitName?.message}
            />

            <FormField
              control={control}
              name="category"
              label="Category"
              placeholder="e.g., Department, Clinic, Ward"
              error={errors.category?.message}
            />

            <FormField
              control={control}
              name="floor"
              label="Floor"
              placeholder="e.g., 3"
              keyboardType="numeric"
              error={errors.floor?.message}
            />

            <FormField
              control={control}
              name="contactNumber"
              label="Contact Number"
              placeholder="+1 234 567 8900"
              keyboardType="phone-pad"
              error={errors.contactNumber?.message}
            />
          </Card>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(200)}>
          <Button
            onPress={onSubmit}
            loading={isSubmitting}
            fullWidth
          >
            Create Unit
          </Button>
        </Animated.View>

        <View className="h-6" />
      </View>
    </Screen>
  );
}
