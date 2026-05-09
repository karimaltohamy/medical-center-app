import React from 'react';
import { View, Text, FlatList } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '@/components/layout/Screen';
import { Card } from '@/components/ui/Card';
import { useDoctors } from '@/hooks/useDoctors';
import { useAppointments } from '@/hooks/useAppointments';
import { formatFullName } from '@/utils/helpers/format.helpers';
import { formatDate } from '@/utils/helpers/date.helpers';
import { useAuth } from '@/hooks/useAuth';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';

export default function DoctorSchedule() {
  const router = useRouter();
  const { user } = useAuth();
  const { doctors } = useDoctors();
  const { appointments } = useAppointments();

  const doctor = doctors.find((d) => d.id === user?.doctorId);

  // Get all appointments for this doctor, sorted by date then time
  const myAppointments = appointments
    .filter((apt) => apt.doctorId === doctor?.id)
    .sort((a, b) => {
      const dateCompare = new Date(b.visitDate).getTime() - new Date(a.visitDate).getTime();
      if (dateCompare !== 0) return dateCompare;
      return a.visitTime.localeCompare(b.visitTime);
    });

  // Group appointments by date
  const groupedAppointments: Record<string, typeof appointments> = {};
  myAppointments.forEach((apt) => {
    const dateKey = apt.visitDate;
    if (!groupedAppointments[dateKey]) {
      groupedAppointments[dateKey] = [];
    }
    groupedAppointments[dateKey].push(apt);
  });

  const renderAppointment = (apt: any) => {
    // For now, we'll need to fetch patient name from a global store or pass through
    // We'll use the appointments list which already has patient info in real app
    // For now, just show patient ID
    return (
      <Card
        key={apt.id}
        pressable
        onPress={() => router.push(`/(doctor)/schedule/${apt.id}`)}
        className="mb-2 p-3"
      >
        <View className="flex-row items-center justify-between">
          <View className="flex-1">
            <Text className="text-slate-900 dark:text-white font-medium">
              {apt.patientId ? `Patient ${apt.patientId.slice(0, 8)}` : 'Unknown Patient'}
            </Text>
            <Text className="text-slate-600 dark:text-slate-400 text-sm">
              {apt.visitTime}
            </Text>
            <Text className="text-slate-500 dark:text-slate-500 text-xs truncate max-w-48">
              {apt.description}
            </Text>
          </View>
          <StatusBadge status={apt.visitStatus} />
        </View>
      </Card>
    );
  };

  const renderDateGroup = ({ item: [date, dayAppointments] }: { item: [string, any[]] }) => (
    <Animated.View entering={FadeInDown}>
      <Text className="text-lg font-semibold text-slate-900 dark:text-white mt-4 mb-2">
        {formatDate(date)}
      </Text>
      <View className="gap-2">
        {dayAppointments.map((apt) => renderAppointment(apt))}
      </View>
    </Animated.View>
  );

  return (
    <Screen scroll>
      <View className="p-4">
        <Text className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
          My Schedule
        </Text>

        {myAppointments.length === 0 ? (
          <Card className="p-6">
            <View className="items-center">
              <Ionicons name="calendar-outline" size={48} color="#94A3B8" />
              <Text className="text-slate-600 dark:text-slate-400 text-center mt-3">
                No appointments scheduled
              </Text>
            </View>
          </Card>
        ) : (
          <FlatList
            data={Object.entries(groupedAppointments)}
            keyExtractor={([date]) => date}
            renderItem={renderDateGroup}
            contentContainerClassName="pb-4"
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>
    </Screen>
  );
}
