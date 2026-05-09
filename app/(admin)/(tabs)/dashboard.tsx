import { BarChart } from '@/components/charts/BarChart';
import { LineChart } from '@/components/charts/LineChart';
import { StatCard } from '@/components/dashboard/StatCard';
import { Screen } from '@/components/layout/Screen';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { Avatar } from '@/components/ui/Avatar';
import { Card } from '@/components/ui/Card';
import { Modal } from '@/components/ui/Modal';
import { useAppointments } from '@/hooks/useAppointments';
import { useAuth } from '@/hooks/useAuth';
import { useDoctors } from '@/hooks/useDoctors';
import { usePatients } from '@/hooks/usePatients';
import { AppointmentStatus } from '@/types/enums/AppointmentStatus';
import { formatDate } from '@/utils/helpers/date.helpers';
import { formatFullName } from '@/utils/helpers/format.helpers';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

export default function AdminDashboard() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const { doctors } = useDoctors();
  const { patients } = usePatients();
  const { appointments } = useAppointments();

  // Modal state for logout confirmation
  const [showLogoutModal, setShowLogoutModal] = useState(false);

   const handleLogout = async () => {
     await logout();
     router.replace('/(auth)/login');
   };

  // Calculate statistics
  const totalDoctors = doctors.length;
  const totalPatients = patients.length;
  const totalAppointments = appointments.length;
  const pendingAppointments = appointments.filter(
    (a) => a.visitStatus === AppointmentStatus.SCHEDULED
  ).length;
  const completedAppointments = appointments.filter(
    (a) => a.visitStatus === AppointmentStatus.COMPLETED
  ).length;

  // Get recent appointments (last 5)
  const recentAppointments = appointments
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  return (
    <Screen scroll>
      <View className="p-4">
        {/* Welcome Section */}
        <Animated.View entering={FadeInDown} className="mb-6">
          <Text className="text-2xl font-bold text-slate-900 dark:text-white">
            Welcome back, {user?.firstName}!
          </Text>
          <Text className="text-slate-600 dark:text-slate-400 mt-1">
            Here's what's happening in your medical center today
          </Text>
        </Animated.View>

        {/* Statistics Grid */}
        <View className="gap-3 mb-6">
          <View className="flex-row gap-3">
            <View className="flex-1">
              <StatCard
                title="Total Doctors"
                value={totalDoctors}
                icon="medical"
                color="#0284C7"
                delay={0}
              />
            </View>
            <View className="flex-1">
              <StatCard
                title="Total Patients"
                value={totalPatients}
                icon="people"
                color="#10B981"
                delay={100}
              />
            </View>
          </View>
          <View className="flex-row gap-3">
            <View className="flex-1">
              <StatCard
                title="Total Visits"
                value={totalAppointments}
                icon="calendar"
                color="#F59E0B"
                delay={200}
              />
            </View>
            <View className="flex-1">
              <StatCard
                title="Pending"
                value={pendingAppointments}
                icon="time"
                color="#EF4444"
                delay={300}
              />
            </View>
          </View>
        </View>

        {/* Quick Actions */}
        <Animated.View entering={FadeInDown.delay(400)} className="mb-6">
          <Text className="text-lg font-semibold text-slate-900 dark:text-white mb-3">
            Quick Actions
          </Text>
          <View className="flex-row gap-3">
            <Pressable
              onPress={() => router.push('/(admin)/doctors/create')}
              className="flex-1 bg-primary-500 rounded-xl p-4 active:opacity-80"
            >
              <Ionicons name="add-circle-outline" size={24} color="#FFFFFF" />
              <Text className="text-white font-semibold mt-2">Add Doctor</Text>
            </Pressable>
            <Pressable
              onPress={() => router.push('/(admin)/patients/create')}
              className="flex-1 bg-success rounded-xl p-4 active:opacity-80"
            >
              <Ionicons name="person-add-outline" size={24} color="#FFFFFF" />
              <Text className="text-white font-semibold mt-2">Add Patient</Text>
            </Pressable>
            <Pressable
              onPress={() => router.push('/(admin)/appointments/create')}
              className="flex-1 bg-warning rounded-xl p-4 active:opacity-80"
            >
              <Ionicons name="calendar-outline" size={24} color="#FFFFFF" />
              <Text className="text-white font-semibold mt-2">Book Appt</Text>
            </Pressable>
          </View>
        </Animated.View>

        {/* Recent Appointments */}
        <Animated.View entering={FadeInDown.delay(500)} className="mb-6">
          <View className="flex-row justify-between items-center mb-3">
            <Text className="text-lg font-semibold text-slate-900 dark:text-white">
              Recent Appointments
            </Text>
            <Pressable onPress={() => router.push('/(admin)/appointments')}>
              <Text className="text-primary-500 font-medium">View All</Text>
            </Pressable>
          </View>

          {recentAppointments.length === 0 ? (
            <Card>
              <Text className="text-slate-600 dark:text-slate-400 text-center py-4">
                No appointments yet
              </Text>
            </Card>
          ) : (
            <View className="gap-3">
              {recentAppointments.map((appointment, index) => {
                const doctor = doctors.find((d) => d.id === appointment.doctorId);
                const patient = patients.find((p) => p.id === appointment.patientId);

                return (
                  <Card
                    key={appointment.id}
                    pressable
                    onPress={() => router.push(`/(admin)/appointments/${appointment.id}`)}
                    delay={index * 50}
                  >
                    <View className="flex-row items-center justify-between">
                      <View className="flex-row items-center flex-1">
                        <Avatar
                          name={patient ? formatFullName(patient.firstName, patient.lastName) : 'Unknown'}
                          size="md"
                        />
                        <View className="ml-3 flex-1">
                          <Text className="text-slate-900 dark:text-white font-semibold">
                            {patient ? formatFullName(patient.firstName, patient.lastName) : 'Unknown Patient'}
                          </Text>
                          <Text className="text-slate-600 dark:text-slate-400 text-sm">
                            Dr. {doctor ? formatFullName(doctor.firstName, doctor.lastName) : 'Unknown'}
                          </Text>
                          <Text className="text-slate-500 dark:text-slate-500 text-xs mt-1">
                            {formatDate(appointment.visitDate)} • {appointment.visitTime}
                          </Text>
                        </View>
                      </View>
                      <StatusBadge status={appointment.visitStatus} />
                    </View>
                  </Card>
                );
              })}
            </View>
          )}
        </Animated.View>

        {/* Charts Section */}
        <Animated.View entering={FadeInDown.delay(600)}>
          <View className="flex-row justify-between items-center mb-3">
            <Text className="text-lg font-semibold text-slate-900 dark:text-white">
              Analytics Overview
            </Text>
            <Pressable onPress={() => router.push('/(admin)/reports')}>
              <Text className="text-primary-500 font-medium">View All</Text>
            </Pressable>
          </View>
          <Card className="p-4 mb-4 gap-4">
            <View className="h-48">
              {doctors.length > 0 ? (
                <BarChart
                  data={doctors.map((doc) => appointments.filter(a => a.doctorId === doc.id).length)}
                  labels={doctors.map(d => d.lastName.slice(0, 3).toUpperCase())}
                  color="#0284C7"
                  height={180}
                />
              ) : (
                <View className="flex-1 items-center justify-center">
                  <Text className="text-slate-500">No data available</Text>
                </View>
              )}
            </View>
          </Card>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(700)}>
          <Text className="text-lg font-semibold text-slate-900 dark:text-white mb-3">
            Monthly Completed Appointments
          </Text>
          <Card className="p-4">
            <View className="h-48">
              {appointments.length > 0 ? (
                <LineChart
                  data={[12, 19, 15, 25, 22, 30]} // Mock monthly data - in real app would aggregate
                  labels={['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']}
                  color="#10B981"
                  height={180}
                />
              ) : (
                <View className="flex-1 items-center justify-center">
                  <Text className="text-slate-500">No data available</Text>
                </View>
              )}
            </View>
          </Card>
        </Animated.View>

        {/* Logout Section */}
        <Animated.View entering={FadeInDown.delay(800)}>
          <Pressable
            onPress={() => setShowLogoutModal(true)}
            className="bg-red-50 dark:bg-red-900/20 rounded-xl p-4 flex-row items-center justify-center active:opacity-80 mt-5"
          >
            <Ionicons name="log-out-outline" size={24} color="#EF4444" />
            <Text className="text-red-600 dark:text-red-400 font-semibold ml-2">Logout</Text>
          </Pressable>
        </Animated.View>

        {/* Logout Confirmation Modal */}
        <Modal
          visible={showLogoutModal}
          onClose={() => setShowLogoutModal(false)}
          title="Confirm Logout"
          description="Are you sure you want to logout?"
        >
          <View className="flex-row gap-3 mt-4">
            <Pressable
              onPress={() => setShowLogoutModal(false)}
              className="flex-1 bg-slate-200 dark:bg-slate-700 rounded-lg py-3 items-center justify-center"
            >
              <Text className="text-slate-700 dark:text-slate-200 font-semibold">Cancel</Text>
            </Pressable>
            <Pressable
              onPress={handleLogout}
              className="flex-1 bg-red-500 rounded-lg py-3 items-center justify-center"
            >
              <Text className="text-white font-semibold">Logout</Text>
            </Pressable>
          </View>
        </Modal>

        {/* Bottom Padding */}
        <View className="h-6" />
      </View>
    </Screen>
  );
}
