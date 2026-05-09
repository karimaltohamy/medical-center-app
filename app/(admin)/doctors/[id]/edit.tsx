import { FormField } from '@/components/forms/FormField';
import { Screen } from '@/components/layout/Screen';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { useDoctorForm } from '@/hooks/useDoctorForm';
import { useDoctors } from '@/hooks/useDoctors';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

export default function AdminEditDoctor() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { doctors, fetchDoctors } = useDoctors();
  const doctor = doctors.find((d) => d.id === id);

  useEffect(() => {
    if (!doctor && doctors.length > 0) {
      // Doctor not in current list, could be loaded separately
      // For now we rely on the parent list having loaded
    }
  }, [doctor, doctors.length]);

  const {
    control,
    errors,
    isSubmitting,
    onSubmit,
    isEdit,
  } = useDoctorForm({
    doctor,
    onSuccess: () => {
      fetchDoctors();
      router.back();
    },
  });

  if (!doctor && doctors.length > 0) {
    return (
      <Screen>
        <View className="flex-1 items-center justify-center">
          <Text className="text-slate-600 dark:text-slate-400">Doctor not found</Text>
        </View>
      </Screen>
    );
  }

  return (
    <Screen scroll>
      <View className="p-4">
        {/* Header */}
        <Animated.View entering={FadeInDown}>
          <Pressable onPress={() => router.back()} className="flex-row items-center mb-4">
            <Ionicons name="arrow-back" size={24} color="#0284C7" />
            <Text className="text-primary-500 font-semibold ml-2">Back</Text>
          </Pressable>
          <Text className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
            Edit Doctor
          </Text>
        </Animated.View>

        {/* Form */}
        <Animated.View entering={FadeInDown.delay(100)}>
          <Card className="p-4 mb-4 gap-4">
            <FormField
              control={control}
              name="firstName"
              label="First Name"
              placeholder="Enter first name"
              error={errors.firstName?.message}
            />

            <FormField
              control={control}
              name="lastName"
              label="Last Name"
              placeholder="Enter last name"
              error={errors.lastName?.message}
            />

            <FormField
              control={control}
              name="field"
              label="Specialty"
              placeholder="e.g., Cardiology, Dermatology"
              error={errors.field?.message}
            />

            <FormField
              control={control}
              name="experienceYears"
              label="Years of Experience"
              placeholder="e.g., 5"
              keyboardType="numeric"
              error={errors.experienceYears?.message}
            />

            <FormField
              control={control}
              name="shiftTime"
              label="Shift Time"
              placeholder="e.g., 9:00 AM - 5:00 PM"
              error={errors.shiftTime?.message}
            />

            <FormField
              control={control}
              name="unitId"
              label="Unit/Department ID"
              placeholder="e.g., unit-1"
              error={errors.unitId?.message}
            />

            <FormField
              control={control}
              name="email"
              label="Email (Optional)"
              placeholder="doctor@example.com"
              keyboardType="email-address"
              error={errors.email?.message}
            />

            <FormField
              control={control}
              name="phone"
              label="Phone (Optional)"
              placeholder="+1 234 567 8900"
              keyboardType="phone-pad"
              error={errors.phone?.message}
            />
          </Card>
        </Animated.View>

        {/* Submit Button */}
        <Animated.View entering={FadeInDown.delay(200)}>
          <Button
            onPress={onSubmit}
            loading={isSubmitting}
            fullWidth
          >
            Update Doctor
          </Button>
        </Animated.View>

        {/* Bottom padding */}
        <View className="h-6" />
      </View>
    </Screen>
  );
}
