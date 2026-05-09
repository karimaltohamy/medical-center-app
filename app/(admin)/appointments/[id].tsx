import { Screen } from '@/components/layout/Screen';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { useAppointments } from '@/hooks/useAppointments';
import { useDoctors } from '@/hooks/useDoctors';
import { usePatients } from '@/hooks/usePatients';
import { formatDate } from '@/utils/helpers/date.helpers';
import { formatFullName } from '@/utils/helpers/format.helpers';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

export default function AdminAppointmentDetails() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { appointments } = useAppointments();
  const { doctors } = useDoctors();
  const { patients } = usePatients();

  const appointment = appointments.find((a) => a.id === id);
  const doctor = doctors.find((d) => d.id === appointment?.doctorId);
  const patient = patients.find((p) => p.id === appointment?.patientId);

  if (!appointment) {
    return (
      <Screen>
        <View className="flex-1 items-center justify-center">
          <Text className="text-slate-600 dark:text-slate-400">Appointment not found</Text>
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

        {/* Appointment Header */}
        <Animated.View entering={FadeInDown.delay(100)}>
          <Card className="mb-4">
            <View className="flex-row justify-between items-center mb-4">
              <Text className="text-xl font-bold text-slate-900 dark:text-white">
                Appointment Details
              </Text>
              <StatusBadge status={appointment.visitStatus} />
            </View>

            <View className="gap-y-4">
              <View className="flex-row items-center">
                <Ionicons name="calendar" size={20} color="#0284C7" />
                <Text className="ml-2 text-slate-700 dark:text-slate-300">
                  {formatDate(appointment.visitDate)} at {appointment.visitTime}
                </Text>
              </View>

              <View className="flex-row items-start">
                <Ionicons name="person" size={20} color="#10B981" />
                <View className="ml-2">
                  <Text className="text-sm text-slate-600 dark:text-slate-400">Patient</Text>
                  <Text className="text-slate-900 dark:text-white font-semibold">
                    {patient ? formatFullName(patient.firstName, patient.lastName) : 'Unknown'}
                  </Text>
                </View>
              </View>

              <View className="flex-row items-start">
                <Ionicons name="medical" size={20} color="#F59E0B" />
                <View className="ml-2">
                  <Text className="text-sm text-slate-600 dark:text-slate-400">Doctor</Text>
                  <Text className="text-slate-900 dark:text-white font-semibold">
                    {doctor ? `Dr. ${formatFullName(doctor.firstName, doctor.lastName)}` : 'Unknown'}
                  </Text>
                  <Text className="text-slate-600 dark:text-slate-400 text-sm">
                    {doctor?.field}
                  </Text>
                </View>
              </View>
            </View>
          </Card>
        </Animated.View>

        {/* Description */}
        <Animated.View entering={FadeInDown.delay(200)}>
          <Card className="mb-4">
            <Text className="text-lg font-semibold text-slate-900 dark:text-white mb-3">
              Description
            </Text>
            <Text className="text-slate-700 dark:text-slate-300 leading-relaxed">
              {appointment.description}
            </Text>
          </Card>
        </Animated.View>

        {/* Actions */}
        <Animated.View entering={FadeInDown.delay(300)}>
          <View className="flex-row gap-3">
            <Button
              variant="outline"
              onPress={() => router.push(`/(admin)/appointments/${id}/edit`)}
              className="flex-1"
            >
              <View className="flex-row items-center">
                <Ionicons name="pencil-outline" size={20} color="#0284C7" />
                <Text className="ml-2 text-primary-500">Edit</Text>
              </View>
            </Button>
            <Button
              variant="outline"
              onPress={() => router.replace('/(admin)/appointments')}
              className="flex-1"
            >
              Close
            </Button>
          </View>
        </Animated.View>

        <View className="h-6" />
      </View>
    </Screen>
  );
}
