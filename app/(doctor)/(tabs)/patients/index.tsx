import React from 'react';
import { View, Text, FlatList, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '@/components/layout/Screen';
import { Card } from '@/components/ui/Card';
import { Avatar } from '@/components/ui/Avatar';
import { usePatients } from '@/hooks/usePatients';
import { useAppointments } from '@/hooks/useAppointments';
import { formatFullName } from '@/utils/helpers/format.helpers';
import { formatDate } from '@/utils/helpers/date.helpers';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '@/hooks/useAuth';
import { useDoctors } from '@/hooks/useDoctors';

export default function DoctorPatientsList() {
  const router = useRouter();
  const { user } = useAuth();
  const { doctors } = useDoctors();
  const { patients } = usePatients();
  const { appointments } = useAppointments();

  const doctor = doctors.find((d) => d.id === user?.doctorId);

  // Get unique patient IDs from this doctor's appointments
  const patientIds = [...new Set(appointments
    .filter((apt) => apt.doctorId === doctor?.id)
    .map((apt) => apt.patientId))];

  // Get unique patient objects
  const myPatients = patients.filter((p) => patientIds.includes(p.id));

  const renderPatientCard = ({ item: patient, index }: { item: any; index: number }) => {
    const patientAppointments = appointments.filter(
      (apt) => apt.patientId === patient.id && apt.doctorId === doctor?.id
    );
    const lastVisit = patientAppointments.sort(
      (a, b) => new Date(b.visitDate).getTime() - new Date(a.visitDate).getTime()
    )[0];

    return (
      <Card
        pressable
        onPress={() => router.push(`/(doctor)/patients/${patient.id}`)}
        className="mb-3"
        delay={index * 50}
      >
        <View className="flex-row items-center">
          <Avatar
            name={formatFullName(patient.firstName, patient.lastName)}
            size="lg"
          />
          <View className="ml-3 flex-1">
            <Text className="text-lg font-semibold text-slate-900 dark:text-white">
              {formatFullName(patient.firstName, patient.lastName)}
            </Text>
            <Text className="text-slate-600 dark:text-slate-400 text-sm">
              Blood: {patient.bloodGroup}
            </Text>
            {lastVisit && (
              <Text className="text-slate-500 dark:text-slate-500 text-xs mt-1">
                Last visit: {formatDate(lastVisit.visitDate)}
              </Text>
            )}
            <Text className="text-primary-500 text-sm mt-1">
              {patientAppointments.length} appointment{patientAppointments.length !== 1 ? 's' : ''}
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#94A3B8" />
        </View>
      </Card>
    );
  };

  return (
    <Screen scroll={false}>
      <View className="p-4">
        <Text className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
          My Patients
        </Text>

        {myPatients.length === 0 ? (
          <Card className="p-6">
            <View className="items-center">
              <Ionicons name="people-outline" size={48} color="#94A3B8" />
              <Text className="text-slate-600 dark:text-slate-400 text-center mt-3">
                No patients assigned yet
              </Text>
            </View>
          </Card>
        ) : (
          <FlatList
            data={myPatients}
            keyExtractor={(item) => item.id}
            renderItem={renderPatientCard}
            contentContainerClassName="pb-4"
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>
    </Screen>
  );
}
