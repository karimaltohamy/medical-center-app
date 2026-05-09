import React from 'react';
import { View, Text, FlatList, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '@/components/layout/Screen';
import { Card } from '@/components/ui/Card';
import { useReports } from '@/hooks/useReports';
import { useAppointments } from '@/hooks/useAppointments';
import { useDoctors } from '@/hooks/useDoctors';
import { useAuth } from '@/hooks/useAuth';
import { formatFullName } from '@/utils/helpers/format.helpers';
import { formatDate } from '@/utils/helpers/date.helpers';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';

export default function PatientReportsList() {
  const router = useRouter();
  const { user } = useAuth();
  const { reports } = useReports();
  const { appointments } = useAppointments();
  const { doctors } = useDoctors();

  // Filter reports for this patient (via appointments)
  const myAppointmentIds = appointments
    .filter((apt) => apt.patientId === user?.patientId)
    .map((apt) => apt.id);

  const myReports = reports
    .filter((report) => myAppointmentIds.includes(report.visitId))
    .map((report) => {
      const appointment = appointments.find((apt) => apt.id === report.visitId);
      const doctor = doctors.find((d) => d.id === appointment?.doctorId);
      return {
        ...report,
        appointment,
        doctor,
      };
    })
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const renderReportCard = ({ item: report, index }: { item: any; index: number }) => (
    <Animated.View entering={FadeInDown.delay(index * 50)}>
      <Card className="mb-3 p-4">
        <View className="flex-row justify-between items-start mb-2">
          <Text className="text-lg font-bold text-slate-900 dark:text-white">
            Medical Report
          </Text>
          <Text className="text-slate-500 dark:text-slate-500 text-sm">
            {formatDate(report.createdAt)}
          </Text>
        </View>

        <View className="mb-3">
          <Text className="text-sm text-slate-600 dark:text-slate-400">Diagnosis</Text>
          <Text className="text-slate-900 dark:text-white leading-relaxed">
            {report.diagnosis}
          </Text>
        </View>

        <View className="mb-3">
          <Text className="text-sm text-slate-600 dark:text-slate-400">Treatment Plan</Text>
          <Text className="text-slate-900 dark:text-white leading-relaxed">
            {report.outcome}
          </Text>
        </View>

        {report.doctor && (
          <View className="flex-row items-center bg-slate-100 dark:bg-slate-700 rounded-lg p-3">
            <View className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-900 items-center justify-center mr-2">
              <Text className="text-primary-500 text-xs font-bold">
                {report.doctor.firstName[0]}{report.doctor.lastName[0]}
              </Text>
            </View>
            <View>
              <Text className="text-slate-900 dark:text-white font-medium text-sm">
                Dr. {formatFullName(report.doctor.firstName, report.doctor.lastName)}
              </Text>
              <Text className="text-slate-600 dark:text-slate-400 text-xs">
                {report.doctor.field}
              </Text>
            </View>
          </View>
        )}
      </Card>
    </Animated.View>
  );

  return (
    <Screen scroll={false}>
      <View className="p-4">
        <Text className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
          My Medical Reports
        </Text>

        {myReports.length === 0 ? (
          <Card className="p-6">
            <View className="items-center">
              <Ionicons name="document-text-outline" size={48} color="#94A3B8" />
              <Text className="text-slate-600 dark:text-slate-400 text-center mt-3">
                No medical reports yet
              </Text>
              <Text className="text-slate-500 dark:text-slate-500 text-center text-sm mt-1">
                Reports will appear here after your appointments
              </Text>
            </View>
          </Card>
        ) : (
          <FlatList
            data={myReports}
            keyExtractor={(item) => item.id}
            renderItem={renderReportCard}
            contentContainerClassName="pb-4"
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>
    </Screen>
  );
}
