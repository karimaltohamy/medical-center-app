import { BarChart } from '@/components/charts/BarChart';
import { LineChart } from '@/components/charts/LineChart';
import { Screen } from '@/components/layout/Screen';
import { Card } from '@/components/ui/Card';
import { useAppointments } from '@/hooks/useAppointments';
import { useDoctors } from '@/hooks/useDoctors';
import { usePatients } from '@/hooks/usePatients';
import { formatFullName } from '@/utils/helpers/format.helpers';
import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

export default function AdminReports() {
  const { appointments } = useAppointments();
  const { doctors } = useDoctors();
  const { patients } = usePatients();
  const [timeRange, setTimeRange] = useState<'week' | 'month'>('month');

  // Mock data for charts (in real app, would aggregate from DB)
  const monthlyData = [12, 19, 15, 25, 22, 30, 28, 35, 20, 27, 33, 40];
  const doctorAppointments = doctors.map((doc) =>
    appointments.filter((apt) => apt.doctorId === doc.id).length
  );

  // Summary statistics
  const totalVisits = appointments.length;
  const avgPerDoctor = doctors.length > 0 ? (totalVisits / doctors.length).toFixed(1) : '0';
  const completionRate = appointments.length > 0
    ? ((appointments.filter((a) => a.visitStatus === 'COMPLETED').length / appointments.length) * 100).toFixed(0)
    : '0';

  return (
    <Screen scroll>
      <View className="p-4">
        <Animated.View entering={FadeInDown}>
          <Text className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
            Analytics & Reports
          </Text>
          <Text className="text-slate-600 dark:text-slate-400 mb-6">
            Overview of medical center performance
          </Text>
        </Animated.View>

        {/* Summary Stats */}
        <View className="gap-3 mb-6">
          <View className="flex-row gap-3">
            <View className="flex-1">
              <Card className="p-4">
                <Text className="text-slate-600 dark:text-slate-400 text-sm">
                  Total Visits
                </Text>
                <Text className="text-3xl font-bold text-slate-900 dark:text-white mt-1">
                  {totalVisits}
                </Text>
              </Card>
            </View>
            <View className="flex-1">
              <Card className="p-4">
                <Text className="text-slate-600 dark:text-slate-400 text-sm">
                  Per Doctor Avg
                </Text>
                <Text className="text-3xl font-bold text-slate-900 dark:text-white mt-1">
                  {avgPerDoctor}
                </Text>
              </Card>
            </View>
          </View>
          <View className="flex-row gap-3">
            <View className="flex-1">
              <Card className="p-4">
                <Text className="text-slate-600 dark:text-slate-400 text-sm">
                  Completion Rate
                </Text>
                <Text className="text-3xl font-bold text-success mt-1">
                  {completionRate}%
                </Text>
              </Card>
            </View>
            <View className="flex-1">
              <Card className="p-4">
                <Text className="text-slate-600 dark:text-slate-400 text-sm">
                  Total Patients
                </Text>
                <Text className="text-3xl font-bold text-slate-900 dark:text-white mt-1">
                  {patients.length}
                </Text>
              </Card>
            </View>
          </View>
        </View>

        {/* Appointments by Doctor */}
        <Animated.View entering={FadeInDown.delay(100)} className="mb-6">
          <Text className="text-lg font-semibold text-slate-900 dark:text-white mb-3">
            Appointments by Doctor
          </Text>
          <Card className="p-4">
            <View className="h-48">
              {doctors.length > 0 ? (
                <BarChart
                  data={doctorAppointments}
                  labels={doctors.map(d => d.lastName.slice(0, 3).toUpperCase())}
                  color="#0284C7"
                  height={180}
                />
              ) : (
                <View className="flex-1 items-center justify-center">
                  <Text className="text-slate-500">No data</Text>
                </View>
              )}
            </View>
          </Card>
        </Animated.View>

        {/* Monthly Trend */}
        <Animated.View entering={FadeInDown.delay(200)} className="mb-6">
          <View className="flex-row justify-between items-center mb-3">
            <Text className="text-lg font-semibold text-slate-900 dark:text-white">
              Monthly Trend
            </Text>
            <View className="flex-row gap-2">
              <Pressable
                onPress={() => setTimeRange('week')}
                className={`px-3 py-1 rounded-full ${timeRange === 'week' ? 'bg-primary-500' : 'bg-slate-200 dark:bg-slate-700'
                  }`}
              >
                <Text className={`text-sm ${timeRange === 'week' ? 'text-white' : 'text-slate-700 dark:text-slate-300'}`}>
                  Week
                </Text>
              </Pressable>
              <Pressable
                onPress={() => setTimeRange('month')}
                className={`px-3 py-1 rounded-full ${timeRange === 'month' ? 'bg-primary-500' : 'bg-slate-200 dark:bg-slate-700'
                  }`}
              >
                <Text className={`text-sm ${timeRange === 'month' ? 'text-white' : 'text-slate-700 dark:text-slate-300'}`}>
                  Month
                </Text>
              </Pressable>
            </View>
          </View>
          <Card className="p-4">
            <View className="h-48">
              <LineChart
                data={monthlyData}
                labels={['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']}
                color="#10B981"
                height={180}
              />
            </View>
          </Card>
        </Animated.View>

        {/* Doctor Performance Table */}
        <Animated.View entering={FadeInDown.delay(300)}>
          <Text className="text-lg font-semibold text-slate-900 dark:text-white mb-3">
            Doctor Performance
          </Text>
          <Card className="p-4">
            {doctors.map((doctor, index) => {
              const docAppointments = appointments.filter((apt) => apt.doctorId === doctor.id);
              const completed = docAppointments.filter((a) => a.visitStatus === 'COMPLETED').length;
              const rate = docAppointments.length > 0 ? ((completed / docAppointments.length) * 100).toFixed(0) : '0';

              return (
                <View
                  key={doctor.id}
                  className={`py-3 ${index !== doctors.length - 1 ? 'border-b border-slate-200 dark:border-slate-700' : ''}`}
                >
                  <View className="flex-row justify-between items-center">
                    <View>
                      <Text className="text-slate-900 dark:text-white font-semibold">
                        Dr. {formatFullName(doctor.firstName, doctor.lastName)}
                      </Text>
                      <Text className="text-slate-600 dark:text-slate-400 text-sm">
                        {doctor.field}
                      </Text>
                    </View>
                    <View className="items-end">
                      <Text className="text-slate-900 dark:text-white font-bold">
                        {docAppointments.length}
                      </Text>
                      <Text className="text-success text-sm">{rate}% completed</Text>
                    </View>
                  </View>
                </View>
              );
            })}
          </Card>
        </Animated.View>

        <View className="h-6" />
      </View>
    </Screen>
  );
}
