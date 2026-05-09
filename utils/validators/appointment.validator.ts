import { z } from 'zod';
import { AppointmentStatus } from '@/types/enums/AppointmentStatus';

export const createAppointmentSchema = z.object({
  visitDate: z
    .date({
      required_error: 'Appointment date is required',
      invalid_type_error: 'Invalid date',
    })
    .min(new Date(new Date().setHours(0, 0, 0, 0)), 'Cannot book appointments in the past'),
  visitTime: z
    .string()
    .min(1, 'Time is required')
    .regex(/^\d{1,2}:\d{2} (AM|PM)$/, 'Time must be in format "10:00 AM"'),
  description: z
    .string()
    .min(10, 'Description must be at least 10 characters')
    .max(500, 'Description must be less than 500 characters'),
  doctorId: z
    .string()
    .min(1, 'Doctor is required'),
  patientId: z
    .string()
    .min(1, 'Patient is required'),
  visitStatus: z.nativeEnum(AppointmentStatus, {
    required_error: 'Status is required',
    invalid_type_error: 'Invalid status',
  }).default(AppointmentStatus.SCHEDULED),
});

export const updateAppointmentSchema = createAppointmentSchema
  .partial()
  .omit({ doctorId: true, patientId: true });

export type CreateAppointmentFormData = z.infer<typeof createAppointmentSchema>;
export type UpdateAppointmentFormData = z.infer<typeof updateAppointmentSchema>;
