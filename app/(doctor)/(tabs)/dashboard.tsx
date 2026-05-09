import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '@/components/layout/Screen';
import { Card } from '@/components/ui/Card';
import { useAuth } from '@/hooks/useAuth';
import { useDoctors } from '@/hooks/useDoctors';
import { useAppointments } from '@/hooks/useAppointments';
import { usePatients } from '@/hooks/usePatients';
import { AppointmentStatus } from '@/types/enums/AppointmentStatus';
import { formatDate } from '@/utils/helpers/date.helpers';
import { formatFullName } from '@/utils/helpers/format.helpers';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { StatCard } from '@/components/dashboard/StatCard';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { Modal } from '@/components/ui/Modal';

export default function DoctorDashboard() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const { doctors } = useDoctors();
  const { appointments } = useAppointments();
  const { patients } = usePatients();

  // Modal state for logout confirmation
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const handleLogout = async () => {
    await logout();
    router.replace('/(auth)/login');
  };

  // Find current doctor's record
  const doctor = doctors.find((d) => d.id === user?.doctorId);

  // Filter appointments for this doctor
  const myAppointments = appointments.filter((apt) => apt.doctorId === doctor?.id);

  // Calculate stats
  const todayAppointments = myAppointments.filter((apt) => {
    const aptDate = new Date(apt.visitDate).toDateString();
    return aptDate === new Date().toDateString();
  }).length;

  const pendingAppointments = myAppointments.filter(
    (apt) => apt.visitStatus === AppointmentStatus.SCHEDULED
  ).length;

  const completedAppointments = myAppointments.filter(
    (apt) => apt.visitStatus === AppointmentStatus.COMPLETED
  ).length;

  // Get today's schedule (sorted by time)
  const todaySchedule = myAppointments
    .filter((apt) => new Date(apt.visitDate).toDateString() === new Date().toDateString())
    .sort((a, b) => a.visitTime.localeCompare(b.visitTime));

  // Get assigned patients
  const assignedPatientIds = [...new Set(myAppointments.map((apt) => apt.patientId))];
  const assignedPatients = patients.filter((p) => assignedPatientIds.includes(p.id));

  return (
    <Screen scroll>
      <View className="p-4">
        {/* Welcome */}
        <Animated.View entering={FadeInDown} className="mb-6">
          <Text className="text-2xl font-bold text-slate-900 dark:text-white">
            Dr. {user?.firstName}'s Dashboard
          </Text>
          <Text className="text-slate-600 dark:text-slate-400 mt-1">
            {doctor?.field} • {doctor?.shiftTime}
          </Text>
        </Animated.View>

        {/* Stats Grid */}
        <View className="gap-3 mb-6">
          <View className="flex-row gap-3">
            <View className="flex-1">
              <StatCard
                title="Today's Appointments"
                value={todayAppointments}
                icon="calendar"
                color="#0284C7"
                delay={0}
              />
            </View>
            <View className="flex-1">
              <StatCard
                title="Pending"
                value={pendingAppointments}
                icon="time"
                color="#F59E0B"
                delay={100}
              />
            </View>
          </View>
          <View className="flex-row gap-3">
            <View className="flex-1">
              <StatCard
                title="Completed"
                value={completedAppointments}
                icon="checkmark-circle"
                color="#10B981"
                delay={200}
              />
            </View>
            <View className="flex-1">
              <StatCard
                title="My Patients"
                value={assignedPatients.length}
                icon="people"
                color="#8B5CF6"
                delay={300}
              />
            </View>
          </View>
        </View>

        {/* Today's Schedule */}
        <Animated.View entering={FadeInDown.delay(400)} className="mb-6">
          <Text className="text-lg font-semibold text-slate-900 dark:text-white mb-3">
            Today's Schedule
          </Text>
          {todaySchedule.length === 0 ? (
            <Card className="p-4">
              <Text className="text-slate-600 dark:text-slate-400 text-center">
                No appointments scheduled for today
              </Text>
            </Card>
          ) : (
            <View className="gap-3">
              {todaySchedule.map((apt, index) => {
                const patient = patients.find((p) => p.id === apt.patientId);
                return (
                  <Card
                    key={apt.id}
                    pressable
                    onPress={() => router.push(`/(doctor)/schedule/${apt.id}`)}
                    delay={index * 50}
                  >
                    <View className="flex-row items-center justify-between">
                      <View className="flex-row items-center flex-1">
                        <View className="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900 items-center justify-center mr-3">
                          <Text className="text-primary-500 font-bold">
                            {patient ? patient.firstName[0] + patient.lastName[0] : '??'}
                          </Text>
                        </View>
                        <View className="flex-1">
                          <Text className="text-slate-900 dark:text-white font-semibold">
                            {patient ? formatFullName(patient.firstName, patient.lastName) : 'Unknown'}
                          </Text>
                          <Text className="text-slate-600 dark:text-slate-400 text-sm">
                            {apt.visitTime}
                          </Text>
                          <Text className="text-slate-500 dark:text-slate-500 text-xs" numberOfLines={1}>
                            {apt.description}
                          </Text>
                        </View>
                      </View>
                      <StatusBadge status={apt.visitStatus} />
                    </View>
                  </Card>
                );
              })}
            </View>
          )}
        </Animated.View>

        {/* Quick Actions */}
        <Animated.View entering={FadeInDown.delay(500)} className="mb-6">
          <Text className="text-lg font-semibold text-slate-900 dark:text-white mb-3">
            Quick Actions
          </Text>
          <View className="flex-row gap-3">
            <Card
              pressable
              onPress={() => router.push('/(doctor)/reports/create')}
              className="flex-1 p-4"
            >
              <Ionicons name="add-circle-outline" size={24} color="#0284C7" />
              <Text className="text-sm font-semibold text-slate-900 dark:text-white mt-2">
                New Report
              </Text>
            </Card>
            <Card
              pressable
              onPress={() => router.push('/(doctor)/patients')}
              className="flex-1 p-4"
            >
              <Ionicons name="search-outline" size={24} color="#10B981" />
              <Text className="text-sm font-semibold text-slate-900 dark:text-white mt-2">
                Find Patient
              </Text>
            </Card>
          </View>
         </Animated.View>

         {/* Logout Section */}
         <Animated.View entering={FadeInDown.delay(800)}>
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

         {/* Bottom Padding */}
      </View>
    </Screen>
  );
}
