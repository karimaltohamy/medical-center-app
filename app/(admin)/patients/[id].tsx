import { Screen } from '@/components/layout/Screen';
import { Avatar } from '@/components/ui/Avatar';
import { Card } from '@/components/ui/Card';
import { usePatients } from '@/hooks/usePatients';
import { formatDate } from '@/utils/helpers/date.helpers';
import { formatFullName } from '@/utils/helpers/format.helpers';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

export default function AdminPatientDetails() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { patients } = usePatients();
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
                name={formatFullName(patient.firstName, patient.lastName)}
                size="xl"
                className="mb-3"
              />
              <Text className="text-2xl font-bold text-slate-900 dark:text-white">
                {formatFullName(patient.firstName, patient.lastName)}
              </Text>
              <Text className="text-slate-600 dark:text-slate-400 mt-1">
                ID: {patient.id}
              </Text>
            </View>
          </Card>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(200)}>
          <Card className="mb-4">
            <Text className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
              Personal Information
            </Text>
            <View className="gap-y-4">
              <View className="flex-row justify-between py-3 border-b border-slate-200 dark:border-slate-700">
                <Text className="text-slate-600 dark:text-slate-400">Sex</Text>
                <Text className="text-slate-900 dark:text-white font-semibold capitalize">
                  {patient.sex.toLowerCase()}
                </Text>
              </View>
              <View className="flex-row justify-between py-3 border-b border-slate-200 dark:border-slate-700">
                <Text className="text-slate-600 dark:text-slate-400">Date of Birth</Text>
                <Text className="text-slate-900 dark:text-white font-semibold">
                  {formatDate(patient.birthDate)}
                </Text>
              </View>
              <View className="flex-row justify-between py-3 border-b border-slate-200 dark:border-slate-700">
                <Text className="text-slate-600 dark:text-slate-400">Blood Group</Text>
                <Text className="text-slate-900 dark:text-white font-semibold">
                  {patient.bloodGroup}
                </Text>
              </View>
              <View className="flex-row justify-between py-3 border-b border-slate-200 dark:border-slate-700">
                <Text className="text-slate-600 dark:text-slate-400">Phone</Text>
                <Text className="text-slate-900 dark:text-white font-semibold">
                  {patient.phone}
                </Text>
              </View>
              {patient.email && (
                <View className="flex-row justify-between py-3 border-b border-slate-200 dark:border-slate-700">
                  <Text className="text-slate-600 dark:text-slate-400">Email</Text>
                  <Text className="text-slate-900 dark:text-white font-semibold">
                    {patient.email}
                  </Text>
                </View>
              )}
              {patient.medicalNotes && (
                <View className="py-3 border-b border-slate-200 dark:border-slate-700">
                  <Text className="text-slate-600 dark:text-slate-400 mb-2">Medical Notes</Text>
                  <Text className="text-slate-900 dark:text-white">
                    {patient.medicalNotes}
                  </Text>
                </View>
              )}
            </View>
          </Card>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(300)}>
          <View className="flex-row gap-3">
            <Button
              variant="outline"
              onPress={() => router.push(`/(admin)/patients/${patient.id}/edit`)}
              className="flex-1"
            >
              <View className="flex-row items-center">
                <Ionicons name="pencil-outline" size={20} color="#0284C7" />
                <Text className="ml-2 text-primary-500">Edit</Text>
              </View>
            </Button>
            <Button
              variant="danger"
              onPress={() => router.replace('/(admin)/patients')}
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
