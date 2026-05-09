import { useEffect } from 'react';
import { useAppointmentsStore } from '@/store';
import { useDoctorsStore } from '@/store';
import { checkAppointmentConflict, getAvailableTimeSlots } from '@/utils/helpers/conflict.helpers';

/**
 * Hook for appointments data with conflict detection
 */
export const useAppointments = (autoFetch: boolean = true) => {
  const store = useAppointmentsStore();
  const doctorsStore = useDoctorsStore();

  useEffect(() => {
    if (autoFetch && store.appointments.length === 0) {
      store.fetchAppointments();
    }
  }, [autoFetch]);

  /**
   * Get available time slots for a doctor on a specific date
   */
  const getAvailableSlotsForDoctor = (doctorId: string, date: Date): string[] => {
    const doctor = doctorsStore.doctors.find((d) => d.id === doctorId);
    if (!doctor) return [];

    return getAvailableTimeSlots(store.appointments, doctor, date);
  };

  /**
   * Check if a time slot has a conflict
   */
  const hasConflict = (
    doctorId: string,
    date: Date,
    time: string,
    excludeId?: string
  ): boolean => {
    return checkAppointmentConflict(store.appointments, doctorId, date, time, excludeId);
  };

  return {
    ...store,
    getAvailableSlotsForDoctor,
    hasConflict,
  };
};
