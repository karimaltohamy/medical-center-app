import { Screen } from '@/components/layout/Screen';
import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { useAuth } from '@/hooks/useAuth';
import { useDoctors } from '@/hooks/useDoctors';
import { formatFullName } from '@/utils/helpers/format.helpers';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

export default function PatientDoctorDetails() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { doctors } = useDoctors();
  const { user } = useAuth();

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
        <Animated.View entering={FadeInDown}>
          <Pressable onPress={() => router.back()} className="flex-row items-center mb-4">
            <Ionicons name="arrow-back" size={24} color="#0284C7" />
            <Text className="text-primary-500 font-semibold ml-2">Back</Text>
          </Pressable>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(100)}>
          <Card className="mb-4">
            <View className="items-center py-4">
              <Avatar
                name={`Dr. ${doctor.firstName} ${doctor.lastName}`}
                size="xl"
                className="mb-3"
              />
              <Text className="text-2xl font-bold text-slate-900 dark:text-white">
                Dr. {formatFullName(doctor.firstName, doctor.lastName)}
              </Text>
              <Text className="text-primary-500 font-medium text-lg">{doctor.field}</Text>
              <Text className="text-slate-600 dark:text-slate-400 mt-2">
                {doctor.experienceYears} years experience
              </Text>
            </View>
          </Card>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(200)}>
          <Card className="mb-4">
            <Text className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
              Details
            </Text>
            <View className="gap-y-4">
              <View className="flex-row justify-between py-3 border-b border-slate-200 dark:border-slate-700">
                <Text className="text-slate-600 dark:text-slate-400">Shift Time</Text>
                <Text className="text-slate-900 dark:text-white font-semibold">
                  {doctor.shiftTime}
                </Text>
              </View>
              <View className="flex-row justify-between py-3 border-b border-slate-200 dark:border-slate-700">
                <Text className="text-slate-600 dark:text-slate-400">Unit</Text>
                <Text className="text-slate-900 dark:text-white font-semibold">
                  {doctor.unitId}
                </Text>
              </View>
              {doctor.email && (
                <View className="flex-row justify-between py-3 border-b border-slate-200 dark:border-slate-700">
                  <Text className="text-slate-600 dark:text-slate-400">Email</Text>
                  <Text className="text-slate-900 dark:text-white font-semibold">
                    {doctor.email}
                  </Text>
                </View>
              )}
              {doctor.phone && (
                <View className="flex-row justify-between py-3">
                  <Text className="text-slate-600 dark:text-slate-400">Phone</Text>
                  <Text className="text-slate-900 dark:text-white font-semibold">
                    {doctor.phone}
                  </Text>
                </View>
              )}
            </View>
          </Card>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(300)}>
          <Card className="p-4">
            <Text className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
              Actions
            </Text>
            <View className="flex-col gap-3">
              <Button
                fullWidth
                onPress={() => router.push(`/(patient)/appointments/book?doctorId=${doctor.id}`)}
                icon={<Ionicons name="calendar-outline" size={20} color="#fff" />}
              >
                Book Appointment
              </Button>
            </View>
          </Card>
        </Animated.View>

        <View className="h-6" />
      </View>
    </Screen>
  );
}
