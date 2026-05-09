import React, { useState } from 'react';
import { View, Text, FlatList, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '@/components/layout/Screen';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useReports } from '@/hooks/useReports';
import { useAppointments } from '@/hooks/useAppointments';
import { useDoctors } from '@/hooks/useDoctors';
import { usePatients } from '@/hooks/usePatients';
import { formatFullName } from '@/utils/helpers/format.helpers';
import { formatDate } from '@/utils/helpers/date.helpers';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';

export default function DoctorReportsList() {
  const router = useRouter();
  const { reports } = useReports();
  const { appointments } = useAppointments();
  const { doctors } = useDoctors();
  const { patients } = usePatients();

  // Enrich reports with appointment, doctor, and patient info
  const enrichedReports = reports.map((report) => {
    const appointment = appointments.find((apt) => apt.id === report.visitId);
    const doctor = doctors.find((d) => d.id === appointment?.doctorId);
    const patient = patients.find((p) => p.id === appointment?.patientId);
    return {
      ...report,
      appointment,
      doctor,
      patient,
    };
  });

  const renderReportCard = ({ item: report, index }: { item: any; index: number }) => (
    <Animated.View entering={FadeInDown.delay(index * 50)}>
      <Card
        pressable
        onPress={() => {/* Could open report details */}}
        className="mb-3"
      >
        <Text className="text-lg font-semibold text-slate-900 dark:text-white mb-1">
          {report.diagnosis.slice(0, 50)}...
        </Text>
        <Text className="text-slate-600 dark:text-slate-400 text-sm mb-2">
          {report.patient ? formatFullName(report.patient.firstName, report.patient.lastName) : 'Unknown Patient'}
        </Text>
        <View className="flex-row items-center justify-between">
          <Text className="text-slate-500 dark:text-slate-500 text-sm">
            {report.appointment ? formatDate(report.appointment.visitDate) : 'Unknown date'}
          </Text>
          <Ionicons name="chevron-forward" size={20} color="#94A3B8" />
        </View>
      </Card>
    </Animated.View>
  );

  return (
    <Screen scroll={false}>
      <View className="p-4">
        <View className="flex-row justify-between items-center mb-4">
          <Text className="text-2xl font-bold text-slate-900 dark:text-white">
            Medical Reports
          </Text>
          <Button
            onPress={() => router.push('/(doctor)/reports/create')}
            icon={<Ionicons name="add" size={20} color="#FFFFFF" />}
          >
            New Report
          </Button>
        </View>

        {enrichedReports.length === 0 ? (
          <Card className="p-6">
            <View className="items-center">
              <Ionicons name="document-text-outline" size={48} color="#94A3B8" />
              <Text className="text-slate-600 dark:text-slate-400 text-center mt-3">
                No reports created yet
              </Text>
              <Button
                onPress={() => router.push('/(doctor)/reports/create')}
                className="mt-4"
              >
                Create First Report
              </Button>
            </View>
          </Card>
        ) : (
          <FlatList
            data={enrichedReports}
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
