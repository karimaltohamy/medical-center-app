import { Appointment } from '@/types/models/Appointment';
import { Doctor } from '@/types/models/Doctor';
import { AppointmentStatus } from '@/types/enums/AppointmentStatus';
import { isSameDay } from 'date-fns';
import { parseTime, generateTimeSlots } from './date.helpers';

/**
 * Check if a doctor has a conflicting appointment at the given date/time
 */
export const checkAppointmentConflict = (
  appointments: Appointment[],
  doctorId: string,
  date: Date,
  time: string,
  excludeAppointmentId?: string
): boolean => {
  // Filter appointments for this doctor on this date
  const doctorAppointments = appointments.filter(
    (apt) =>
      apt.doctorId === doctorId &&
      isSameDay(new Date(apt.visitDate), date) &&
      apt.visitStatus !== AppointmentStatus.CANCELLED &&
      apt.id !== excludeAppointmentId
  );

  // Check if any appointment has the same time
  return doctorAppointments.some((apt) => apt.visitTime === time);
};

/**
 * Get available time slots for a doctor on a given date
 */
export const getAvailableTimeSlots = (
  appointments: Appointment[],
  doctor: Doctor,
  date: Date
): string[] => {
  try {
    // Parse shift time (e.g., "9:00 AM - 5:00 PM")
    const [startTime, endTime] = doctor.shiftTime.split(' - ');

    // Generate all possible 30-minute slots
    const allSlots = generateTimeSlots(startTime, endTime, 30);

    // Filter out booked slots
    const availableSlots = allSlots.filter(
      (slot) => !checkAppointmentConflict(appointments, doctor.id, date, slot)
    );

    return availableSlots;
  } catch (error) {
    console.error('Error generating available time slots:', error);
    return [];
  }
};

/**
 * Check if a time slot is within doctor's shift
 */
export const isTimeWithinShift = (doctor: Doctor, time: string): boolean => {
  try {
    const [startTime, endTime] = doctor.shiftTime.split(' - ');
    const slotTime = parseTime(time);
    const shiftStart = parseTime(startTime);
    const shiftEnd = parseTime(endTime);

    return slotTime >= shiftStart && slotTime <= shiftEnd;
  } catch (error) {
    return false;
  }
};

/**
 * Get conflict message for UI display
 */
export const getConflictMessage = (
  hasConflict: boolean,
  doctorName?: string
): string | null => {
  if (!hasConflict) return null;

  if (doctorName) {
    return `Dr. ${doctorName} already has an appointment at this time`;
  }

  return 'This time slot is not available';
};

/**
 * Count appointments for a doctor on a specific date
 */
export const countDoctorAppointments = (
  appointments: Appointment[],
  doctorId: string,
  date: Date
): number => {
  return appointments.filter(
    (apt) =>
      apt.doctorId === doctorId &&
      isSameDay(new Date(apt.visitDate), date) &&
      apt.visitStatus !== AppointmentStatus.CANCELLED
  ).length;
};

/**
 * Get doctor's busiest time slots (for analytics)
 */
export const getDoctorBusiestSlots = (
  appointments: Appointment[],
  doctorId: string
): Record<string, number> => {
  const slotCounts: Record<string, number> = {};

  appointments
    .filter(
      (apt) =>
        apt.doctorId === doctorId &&
        apt.visitStatus !== AppointmentStatus.CANCELLED
    )
    .forEach((apt) => {
      slotCounts[apt.visitTime] = (slotCounts[apt.visitTime] || 0) + 1;
    });

  return slotCounts;
};
