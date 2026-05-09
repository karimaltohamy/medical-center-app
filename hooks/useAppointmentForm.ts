import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { createAppointmentSchema, updateAppointmentSchema, CreateAppointmentFormData, UpdateAppointmentFormData } from '@/utils/validators/appointment.validator';
import { useAppointmentsStore } from '@/store';
import { useEffect, useMemo } from 'react';
import { Appointment } from '@/types/models/Appointment';
import { useDoctors } from '@/hooks/useDoctors';
import { checkAppointmentConflict, getAvailableTimeSlots } from '@/utils/helpers/conflict.helpers';

type AppointmentFormData = CreateAppointmentFormData & UpdateAppointmentFormData;

interface UseAppointmentFormProps {
  appointment?: Appointment | null;
  patientId?: string; // Auto-assign patientId (for patient bookings)
  onSuccess?: () => void;
}

export function useAppointmentForm({ appointment, patientId, onSuccess }: UseAppointmentFormProps) {
  const isEdit = !!appointment;
  const { createAppointment, updateAppointment, appointments } = useAppointmentsStore();
  const { doctors } = useDoctors();

   const {
     control,
     handleSubmit,
     formState: { errors, isSubmitting },
     reset,
     setValue,
     watch,
   } = useForm<AppointmentFormData, any, unknown>({
     resolver: zodResolver(isEdit ? updateAppointmentSchema : createAppointmentSchema),
     defaultValues: {
       visitDate: '',
       visitTime: '',
       description: '',
       visitStatus: 'SCHEDULED',
       doctorId: '',
       patientId: patientId || '',
     },
   });

  // Watch doctorId and visitDate to update available slots
  const selectedDoctorId = watch('doctorId');
  const selectedDate = watch('visitDate');

  // Filter relevant appointments (exclude current one if editing)
  const relevantAppointments = useMemo(() => {
    if (!selectedDoctorId) return [];
    return appointments.filter(
      (apt) =>
        apt.doctorId === selectedDoctorId &&
        apt.id !== appointment?.id &&
        apt.visitStatus !== 'CANCELLED'
    );
  }, [appointments, selectedDoctorId, appointment?.id]);

  // Calculate available time slots
  const availableTimeSlots = useMemo(() => {
    if (!selectedDoctorId || !selectedDate) return [];

    const doctor = doctors.find((d) => d.id === selectedDoctorId);
    if (!doctor) return [];

    return getAvailableTimeSlots(relevantAppointments, doctor, new Date(selectedDate));
  }, [selectedDoctorId, selectedDate, doctors, relevantAppointments]);

  useEffect(() => {
    if (appointment) {
      reset({
        visitDate: appointment.visitDate,
        visitTime: appointment.visitTime,
        description: appointment.description || '',
        visitStatus: appointment.visitStatus,
        doctorId: appointment.doctorId,
        patientId: appointment.patientId,
      });
    }
  }, [appointment, reset]);

  const onSubmit = async (data: AppointmentFormData) => {
    try {
      // Check for conflicts
      if (!isEdit) {
        const hasConflict = checkAppointmentConflict(
          relevantAppointments,
          data.doctorId,
          new Date(data.visitDate),
          data.visitTime
        );
        if (hasConflict) {
          throw new Error('This time slot is already booked. Please choose another time.');
        }
      }

      if (isEdit && appointment) {
        await updateAppointment(appointment.id, data);
      } else {
        await createAppointment(data);
      }
      onSuccess?.();
    } catch (error) {
      throw error;
    }
  };

  return {
    control,
    errors,
    isSubmitting,
    onSubmit: handleSubmit(onSubmit),
    isEdit,
    reset,
    setValue,
    watch,
    availableTimeSlots,
  };
}
