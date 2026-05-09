import React from 'react';
import { View, Text, FlatList, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '@/components/layout/Screen';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useAppointments } from '@/hooks/useAppointments';
import { useDoctors } from '@/hooks/useDoctors';
import { useAuth } from '@/hooks/useAuth';
import { formatFullName } from '@/utils/helpers/format.helpers';
import { formatDate } from '@/utils/helpers/date.helpers';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { StatusBadge } from '@/components/shared/StatusBadge';

export default function PatientAppointmentsList() {
  const router = useRouter();
  const { user } = useAuth();
  const { appointments } = useAppointments();
  const { doctors } = useDoctors();

  const myAppointments = appointments
    .filter((apt) => apt.patientId === user?.patientId)
    .sort((a, b) => new Date(b.visitDate).getTime() - new Date(a.visitDate).getTime());

  const renderAppointment = ({ item: apt, index }: { item: any; index: number }) => {
    const doctor = doctors.find((d) => d.id === apt.doctorId);
    return (
      <Animated.View entering={FadeInDown.delay(index * 50)}>
        <Card className="mb-3 p-4">
          <View className="flex-row justify-between items-start">
            <View className="flex-1">
              <Text className="text-lg font-bold text-slate-900 dark:text-white">
                {formatDate(apt.visitDate)}
              </Text>
              <Text className="text-slate-600 dark:text-slate-400">
                at {apt.visitTime}
              </Text>
              <View className="mt-3">
                <Text className="text-sm text-slate-600 dark:text-slate-400">Doctor</Text>
                <Text className="text-slate-900 dark:text-white font-medium">
                  Dr. {doctor ? formatFullName(doctor.firstName, doctor.lastName) : 'Unknown'}
                </Text>
                <Text className="text-primary-500 text-sm">{doctor?.field}</Text>
              </View>
              <Text className="text-slate-700 dark:text-slate-300 mt-2">
                {apt.description}
              </Text>
              <View className="mt-2">
                <StatusBadge status={apt.visitStatus} />
              </View>
            </View>
          </View>
        </Card>
      </Animated.View>
    );
  };

  return (
    <Screen scroll={false}>
      <View className="p-4">
        <View className="flex-row justify-between items-center mb-4">
          <Text className="text-2xl font-bold text-slate-900 dark:text-white">
            My Appointments
          </Text>
          <Button
            onPress={() => router.push('/(patient)/appointments/book')}
            icon={<Ionicons name="add" size={20} color="#FFFFFF" />}
          >
            Book New
          </Button>
        </View>

        {myAppointments.length === 0 ? (
          <Card className="p-6">
            <View className="items-center">
              <Ionicons name="calendar-outline" size={48} color="#94A3B8" />
              <Text className="text-slate-600 dark:text-slate-400 text-center mt-3">
                No appointments yet
              </Text>
              <Button
                onPress={() => router.push('/(patient)/appointments/book')}
                className="mt-4"
              >
                Book Your First Appointment
              </Button>
            </View>
          </Card>
        ) : (
          <FlatList
            data={myAppointments}
            keyExtractor={(item) => item.id}
            renderItem={renderAppointment}
            contentContainerClassName="pb-4"
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>
    </Screen>
  );
}
