import React from 'react';
import { View, Text, FlatList, Pressable } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Screen } from '@/components/layout/Screen';
import { Card } from '@/components/ui/Card';
import { Avatar } from '@/components/ui/Avatar';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { usePatients } from '@/hooks/usePatients';
import { useAppointments } from '@/hooks/useAppointments';
import { formatFullName } from '@/utils/helpers/format.helpers';
import { formatDate } from '@/utils/helpers/date.helpers';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';

export default function DoctorPatientDetails() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { patients } = usePatients();
  const { appointments } = useAppointments();

  const patient = patients.find((p) => p.id === id);

  if (!patient) {
    return (
      <Screen>
        <View className="flex-1 items-center justify-center">
          <Text className="text-slate-600 dark:text-slate-400">Patient not found</Text>
        </View>
      </Screen>
    );
  }

  // Get all appointments for this patient with this doctor
  const patientHistory = appointments
    .filter((apt) => apt.patientId === patient.id)
    .sort((a, b) => new Date(b.visitDate).getTime() - new Date(a.visitDate).getTime());

  return (
    <Screen scroll>
      <View className="p-4">
        {/* Back button */}
        <Animated.View entering={FadeInDown}>
          <Pressable onPress={() => router.back()} className="flex-row items-center mb-4">
            <Ionicons name="arrow-back" size={24} color="#0284C7" />
            <Text className="text-primary-500 font-semibold ml-2">Back</Text>
          </Pressable>
        </Animated.View>

        {/* Patient Profile */}
        <Animated.View entering={FadeInDown.delay(100)}>
          <Card className="mb-4">
            <View className="flex-row items-center py-2">
              <Avatar
                name={formatFullName(patient.firstName, patient.lastName)}
                size="xl"
              />
              <View className="ml-4 flex-1">
                <Text className="text-2xl font-bold text-slate-900 dark:text-white">
                  {formatFullName(patient.firstName, patient.lastName)}
                </Text>
                <Text className="text-slate-600 dark:text-slate-400">
                  Blood Group: {patient.bloodGroup}
                </Text>
                <Text className="text-slate-600 dark:text-slate-400">
                  DOB: {formatDate(patient.birthDate)} ({Math.floor((Date.now() - new Date(patient.birthDate).getTime()) / (365.25 * 24 * 60 * 60 * 1000))} years)
                </Text>
              </View>
            </View>
          </Card>
        </Animated.View>

        {/* Medical History */}
        <Animated.View entering={FadeInDown.delay(200)}>
          <Text className="text-lg font-semibold text-slate-900 dark:text-white mb-3">
            Appointment History
          </Text>
          {patientHistory.length === 0 ? (
            <Card className="p-4">
              <Text className="text-slate-600 dark:text-slate-400 text-center">
                No appointment history
              </Text>
            </Card>
          ) : (
            <View className="gap-3">
              {patientHistory.map((apt, index) => (
                <Card key={apt.id} className="p-3">
                  <View className="flex-row justify-between items-start">
                    <View>
                      <Text className="text-slate-900 dark:text-white font-medium">
                        {formatDate(apt.visitDate)} at {apt.visitTime}
                      </Text>
                      <Text className="text-slate-600 dark:text-slate-400 text-sm mt-1">
                        {apt.description.slice(0, 100)}...
                      </Text>
                    </View>
                    <StatusBadge status={apt.visitStatus} />
                  </View>
                </Card>
              ))}
            </View>
          )}
        </Animated.View>

        {/* Create Report Button */}
        <Animated.View entering={FadeInDown.delay(300)} className="mt-6 mb-6">
          <Card
            pressable
            onPress={() => router.push(`/(doctor)/reports/create?patientId=${patient.id}`)}
            className="p-4 border-2 border-dashed border-primary-300"
          >
            <View className="flex-row items-center justify-center">
               <Ionicons name="add-circle-outline" size={24} color="#0284C7" />
              <Text className="text-primary-500 font-semibold ml-2">
                Create New Report
              </Text>
            </View>
          </Card>
        </Animated.View>
      </View>
    </Screen>
  );
}
