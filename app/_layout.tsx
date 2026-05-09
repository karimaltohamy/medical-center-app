import '../global.css';
import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { View } from 'react-native';
import { useTheme } from '@/hooks/useTheme';
import { useDoctorsStore, usePatientsStore, useAppointmentsStore, useUnitsStore, useDrugsStore, useReportsStore } from '@/store';

// Create a client
const queryClient = new QueryClient();

export default function RootLayout() {
  const { isDarkMode } = useTheme();
  const fetchDoctors = useDoctorsStore((state) => state.fetchDoctors);
  const fetchPatients = usePatientsStore((state) => state.fetchPatients);
  const fetchAppointments = useAppointmentsStore((state) => state.fetchAppointments);
  const fetchUnits = useUnitsStore((state) => state.fetchUnits);
  const fetchDrugs = useDrugsStore((state) => state.fetchDrugs);
  const fetchReports = useReportsStore((state) => state.fetchReports);

  // Initialize data on app start
  useEffect(() => {
    const initializeData = async () => {
      try {
        // Fetch all initial data in parallel
        await Promise.all([
          fetchDoctors(),
          fetchPatients(),
          fetchAppointments(),
          fetchUnits(),
          fetchDrugs(),
          fetchReports(),
        ]);
      } catch (error) {
        console.error('Failed to initialize data:', error);
      }
    };

    initializeData();
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <QueryClientProvider client={queryClient}>
        <View className={isDarkMode ? 'dark' : ''} style={{ flex: 1 }}>
          <Stack
            screenOptions={{
              headerShown: false,
              contentStyle: { backgroundColor: isDarkMode ? '#0F172A' : '#FFFFFF' },
            }}
          />
        </View>
      </QueryClientProvider>
    </GestureHandlerRootView>
  );
}
