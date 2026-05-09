import { AppointmentStatus } from '../enums/AppointmentStatus';

export interface Appointment {
  id: string;
  visitDate: Date;
  visitTime: string; // e.g., "10:00 AM"
  description: string;
  visitStatus: AppointmentStatus;
  doctorId: string;
  patientId: string;
  createdAt: Date;
  updatedAt: Date;
}

export type CreateAppointmentInput = Omit<Appointment, 'id' | 'createdAt' | 'updatedAt' | 'visitStatus'>;
export type UpdateAppointmentInput = Partial<Omit<Appointment, 'id' | 'createdAt' | 'updatedAt'>>;

// Extended type with doctor and patient details
export interface AppointmentWithDetails extends Appointment {
  doctor?: {
    firstName: string;
    lastName: string;
    field: string;
  };
  patient?: {
    firstName: string;
    lastName: string;
  };
}
