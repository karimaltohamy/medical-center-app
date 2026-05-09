import React from 'react';
import { View, Text, FlatList, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '@/components/layout/Screen';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { SearchBar } from '@/components/shared/SearchBar';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { EmptyState } from '@/components/ui/EmptyState';
import { useAppointments } from '@/hooks/useAppointments';
import { useDoctors } from '@/hooks/useDoctors';
import { usePatients } from '@/hooks/usePatients';
import { formatFullName } from '@/utils/helpers/format.helpers';
import { formatDate } from '@/utils/helpers/date.helpers';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { AppointmentStatus } from '@/types/enums/AppointmentStatus';

export default function AdminAppointmentsList() {
  const router = useRouter();
  const { appointments } = useAppointments();
  const { doctors } = useDoctors();
  const { patients } = usePatients();
  const [searchQuery, setSearchQuery] = React.useState('');
  const [statusFilter, setStatusFilter] = React.useState<AppointmentStatus | null>(null);

  const filteredAppointments = appointments.filter((apt) => {
    const doctor = doctors.find((d) => d.id === apt.doctorId);
    const patient = patients.find((p) => p.id === apt.patientId);
    const searchText = `${formatFullName(doctor?.firstName, doctor?.lastName)} ${formatFullName(patient?.firstName, patient?.lastName)}`.toLowerCase();

    const matchesSearch = searchQuery === '' || searchText.includes(searchQuery.toLowerCase());
    const matchesStatus = !statusFilter || apt.visitStatus === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const renderAppointmentCard = ({ item: appointment, index }: { item: any; index: number }) => {
    const doctor = doctors.find((d) => d.id === appointment.doctorId);
    const patient = patients.find((p) => p.id === appointment.patientId);

    return (
      <Animated.View entering={FadeInDown.delay(index * 50)}>
        <Card
          pressable
          onPress={() => router.push(`/(admin)/appointments/${appointment.id}`)}
          className="mb-3"
        >
          <View className="flex-row items-start justify-between">
            <View className="flex-1">
              <View className="flex-row items-center gap-2 mb-2">
                <Ionicons name="calendar" size={16} color="#0284C7" />
                <Text className="text-sm text-slate-600 dark:text-slate-400">
                  {formatDate(appointment.visitDate)} at {appointment.visitTime}
                </Text>
              </View>
              <Text className="text-base font-semibold text-slate-900 dark:text-white mb-1">
                {doctor ? `Dr. ${formatFullName(doctor.firstName, doctor.lastName)}` : 'Unknown Doctor'}
              </Text>
              <Text className="text-sm text-slate-600 dark:text-slate-400">
                Patient: {patient ? formatFullName(patient.firstName, patient.lastName) : 'Unknown'}
              </Text>
              <Text className="text-xs text-slate-500 dark:text-slate-500 mt-1" numberOfLines={2}>
                {appointment.description}
              </Text>
            </View>
            <StatusBadge status={appointment.visitStatus} />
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
            Appointments
          </Text>
          <Button
            onPress={() => router.push('/(admin)/appointments/create')}
            icon={<Ionicons name="add" size={20} color="#FFFFFF" />}
          >
            Book Appt
          </Button>
        </View>

        <SearchBar
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search by doctor or patient..."
          className="mb-3"
        />

        {/* Status Filters */}
        <View className="flex-row gap-2 mb-3 overflow-x-auto">
          {[null, AppointmentStatus.SCHEDULED, AppointmentStatus.COMPLETED, AppointmentStatus.CANCELLED].map((status) => (
            <Pressable
              key={status || 'all'}
              onPress={() => setStatusFilter(status)}
              className={`px-4 py-2 rounded-full ${
                statusFilter === status
                  ? 'bg-primary-500'
                  : 'bg-slate-200 dark:bg-slate-700'
              }`}
            >
              <Text className={`text-sm font-medium ${
                statusFilter === status ? 'text-white' : 'text-slate-700 dark:text-slate-300'
              }`}>
                {status ? status.replace('_', ' ') : 'All'}
              </Text>
            </Pressable>
          ))}
        </View>

        {filteredAppointments.length === 0 ? (
          <EmptyState
            icon="calendar-outline"
            title="No Appointments"
            description={searchQuery || statusFilter ? 'Try adjusting filters' : 'Schedule your first appointment'}
            actionLabel={!searchQuery && !statusFilter ? 'Book Appointment' : undefined}
            onAction={() => router.push('/(admin)/appointments/create')}
          />
        ) : (
          <FlatList
            data={filteredAppointments}
            keyExtractor={(item) => item.id}
            renderItem={renderAppointmentCard}
            contentContainerClassName="pb-4"
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>
    </Screen>
  );
}
