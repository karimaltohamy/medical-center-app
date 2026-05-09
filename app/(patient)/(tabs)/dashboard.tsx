import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '@/components/layout/Screen';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { StatCard } from '@/components/dashboard/StatCard';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { useAppointments } from '@/hooks/useAppointments';
import { useReports } from '@/hooks/useReports';
import { useAuth } from '@/hooks/useAuth';
import { formatDate } from '@/utils/helpers/date.helpers';
import { useDoctors } from '@/hooks/useDoctors';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { AppointmentStatus } from '@/types/enums/AppointmentStatus';
import { Modal } from '@/components/ui/Modal';

export default function PatientDashboard() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const { appointments } = useAppointments();
  const { reports } = useReports();

  // Modal state for logout confirmation
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const handleLogout = async () => {
    await logout();
    router.replace('/(auth)/login');
  };

  // Get patient's appointments
  const myAppointments = appointments.filter((apt) => apt.patientId === user?.patientId);

  // Stats
  const upcomingAppointments = myAppointments.filter(
    (apt) => apt.visitStatus === AppointmentStatus.SCHEDULED
  ).length;
  const completedAppointments = myAppointments.filter(
    (apt) => apt.visitStatus === AppointmentStatus.COMPLETED
  ).length;
  const totalReports = reports.length;

  // Upcoming appointments
  const upcoming = myAppointments
    .filter((apt) => apt.visitStatus === AppointmentStatus.SCHEDULED)
    .sort((a, b) => new Date(a.visitDate).getTime() - new Date(b.visitDate).getTime())
    .slice(0, 3);

  // Recent reports
  const recentReports = reports
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 3);

  return (
    <Screen scroll>
      <View className="p-4">
        {/* Welcome */}
        <Animated.View entering={FadeInDown} className="mb-6">
          <Text className="text-2xl font-bold text-slate-900 dark:text-white">
            Welcome, {user?.firstName}!
          </Text>
          <Text className="text-slate-600 dark:text-slate-400 mt-1">
            Manage your health journey
          </Text>
        </Animated.View>

        {/* Stats */}
        <View className="gap-3 mb-6">
          <View className="flex-row gap-3">
            <View className="flex-1">
              <StatCard
                title="Upcoming"
                value={upcomingAppointments}
                icon="calendar"
                color="#0284C7"
                delay={0}
              />
            </View>
            <View className="flex-1">
              <StatCard
                title="Completed"
                value={completedAppointments}
                icon="checkmark-circle"
                color="#10B981"
                delay={100}
              />
            </View>
          </View>
          <View className="flex-row gap-3">
            <View className="flex-1">
              <StatCard
                title="My Reports"
                value={totalReports}
                icon="document-text"
                color="#8B5CF6"
                delay={200}
              />
            </View>
            <View className="flex-1">
              <Card className="p-4 justify-center items-center">
                <Ionicons name="search" size={24} color="#F59E0B" />
                <Text className="text-sm font-medium text-slate-900 dark:text-white mt-2">
                  Find Doctor
                </Text>
              </Card>
            </View>
          </View>
        </View>

        {/* Upcoming Appointments */}
        <Animated.View entering={FadeInDown.delay(300)} className="mb-6">
          <View className="flex-row justify-between items-center mb-3">
            <Text className="text-lg font-semibold text-slate-900 dark:text-white">
              Upcoming Appointments
            </Text>
            <Pressable onPress={() => router.push('/(patient)/appointments')}>
              <Text className="text-primary-500 font-medium">View All</Text>
            </Pressable>
          </View>
          {upcoming.length === 0 ? (
            <Card className="p-4">
              <Text className="text-slate-600 dark:text-slate-400 text-center">
                No upcoming appointments
              </Text>
            </Card>
          ) : (
            <View className="gap-3">
              {upcoming.map((apt) => (
                <Card key={apt.id} className="p-3">
                  <Text className="text-slate-900 dark:text-white font-medium">
                    {formatDate(apt.visitDate)} at {apt.visitTime}
                  </Text>
                  <Text className="text-slate-600 dark:text-slate-400 text-sm mt-1">
                    {apt.description.slice(0, 50)}...
                  </Text>
                  <View className="mt-2">
                    <StatusBadge status={apt.visitStatus} />
                  </View>
                </Card>
              ))}
            </View>
          )}
        </Animated.View>

        {/* Quick Actions */}
        <Animated.View entering={FadeInDown.delay(400)} className="mb-6">
          <Text className="text-lg font-semibold text-slate-900 dark:text-white mb-3">
            Quick Actions
          </Text>
          <View className="flex-row gap-3">
            <Pressable
              onPress={() => router.push('/(patient)/appointments/book')}
              className="flex-1 bg-primary-500 rounded-xl p-4 active:opacity-80"
            >
              <Ionicons name="add-circle-outline" size={24} color="#FFFFFF" />
              <Text className="text-white font-semibold mt-2">Book Appointment</Text>
            </Pressable>
            <Pressable
              onPress={() => router.push('/(patient)/doctors')}
              className="flex-1 bg-success rounded-xl p-4 active:opacity-80"
            >
              <Ionicons name="search-outline" size={24} color="#FFFFFF" />
              <Text className="text-white font-semibold mt-2">Find Doctor</Text>
            </Pressable>
          </View>
        </Animated.View>

        {/* Logout Section */}
        <Animated.View entering={FadeInDown.delay(500)}>
          <Pressable
            onPress={() => setShowLogoutModal(true)}
            className="bg-red-50 dark:bg-red-900/20 rounded-xl p-4 flex-row items-center justify-center active:opacity-80"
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

        <View className="h-6" />
      </View>
    </Screen>
  );
}
