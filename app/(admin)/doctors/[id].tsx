import { Screen } from '@/components/layout/Screen';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { useDoctors } from '@/hooks/useDoctors';
import { formatFullName } from '@/utils/helpers/format.helpers';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

export default function AdminDoctorDetails() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { doctors } = useDoctors();
  const doctor = doctors.find((d) => d.id === id);

  if (!doctor) {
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
        {/* Back Header */}
        <Animated.View entering={FadeInDown}>
          <Pressable onPress={() => router.back()} className="flex-row items-center mb-4">
            <Ionicons name="arrow-back" size={24} color="#0284C7" />
            <Text className="text-primary-500 font-semibold ml-2">Back</Text>
          </Pressable>
        </Animated.View>

        {/* Doctor Profile Card */}
        <Animated.View entering={FadeInDown.delay(100)}>
          <Card className="mb-4">
            <View className="items-center py-4">
              <Avatar
                name={formatFullName(doctor.firstName, doctor.lastName)}
                size="xl"
                className="mb-3"
              />
              <Text className="text-2xl font-bold text-slate-900 dark:text-white">
                {formatFullName(doctor.firstName, doctor.lastName)}
              </Text>
              <Text className="text-primary-500 font-medium text-lg">{doctor.field}</Text>
              <Text className="text-slate-600 dark:text-slate-400 mt-1">
                ID: {doctor.id}
              </Text>
            </View>
          </Card>
        </Animated.View>

        {/* Details Card */}
        <Animated.View entering={FadeInDown.delay(200)}>
          <Card className="mb-4">
            <Text className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
              Professional Details
            </Text>

            <View className="gap-y-4">
              <View className="flex-row justify-between items-center py-3 border-b border-slate-200 dark:border-slate-700">
                <Text className="text-slate-600 dark:text-slate-400">Experience</Text>
                <Text className="text-slate-900 dark:text-white font-semibold">
                  {doctor.experienceYears} years
                </Text>
              </View>

              <View className="flex-row justify-between items-center py-3 border-b border-slate-200 dark:border-slate-700">
                <Text className="text-slate-600 dark:text-slate-400">Shift Time</Text>
                <Text className="text-slate-900 dark:text-white font-semibold">
                  {doctor.shiftTime}
                </Text>
              </View>

              <View className="flex-row justify-between items-center py-3 border-b border-slate-200 dark:border-slate-700">
                <Text className="text-slate-600 dark:text-slate-400">Unit ID</Text>
                <Text className="text-slate-900 dark:text-white font-semibold">
                  {doctor.unitId || 'Not assigned'}
                </Text>
              </View>

              <View className="flex-row justify-between items-center py-3">
                <Text className="text-slate-600 dark:text-slate-400">Status</Text>
                <StatusBadge status="SCHEDULED" size="md" />
              </View>
            </View>
          </Card>
        </Animated.View>

        {/* Actions */}
        <Animated.View entering={FadeInDown.delay(300)}>
          <View className="flex-row gap-3">
            <Button
              variant="outline"
              onPress={() => router.push(`/(admin)/doctors/${doctor.id}/edit`)}
              className="flex-1"
            >
              <View className="flex-row items-center">
                <Ionicons name="pencil-outline" size={20} color="#0284C7" />
                <Text className="ml-2 text-primary-500">Edit Doctor</Text>
              </View>
            </Button>
            <Button
              variant="danger"
              onPress={() => {
                router.replace(`/(admin)/doctors`);
              }}
              className="flex-1"
            >
              <View className="flex-row items-center">
                <Ionicons name="trash-outline" size={20} color="#FFFFFF" />
                <Text className="ml-2">Delete</Text>
              </View>
            </Button>
          </View>
        </Animated.View>

        {/* Bottom padding */}
        <View className="h-6" />
      </View>
    </Screen>
  );
}
