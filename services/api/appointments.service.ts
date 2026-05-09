import { BaseService } from './base.service';
import {
  Appointment,
  CreateAppointmentInput,
  UpdateAppointmentInput,
  AppointmentWithDetails,
} from '@/types/models/Appointment';
import { AppointmentStatus } from '@/types/enums/AppointmentStatus';
import { initialAppointments } from '@/data/appointments.data';
import { initialDoctors } from '@/data/doctors.data';
import { initialPatients } from '@/data/patients.data';
import { v4 as uuidv4 } from 'uuid';
import { isSameDay } from 'date-fns';

class AppointmentsService extends BaseService {
  private appointments: Appointment[] = [...initialAppointments];

  /**
   * Get all appointments
   */
  async getAll(): Promise<Appointment[]> {
    try {
      this.log('Fetching all appointments');
      await this.delay();
      return [...this.appointments];
    } catch (error) {
      return this.handleError(error, 'AppointmentsService.getAll');
    }
  }

  /**
   * Get appointment by ID
   */
  async getById(id: string): Promise<Appointment> {
    try {
      this.log('Fetching appointment by ID', { id });
      await this.delay();

      const appointment = this.appointments.find((a) => a.id === id);
      if (!appointment) {
        throw new Error(`Appointment with ID ${id} not found`);
      }

      return appointment;
    } catch (error) {
      return this.handleError(error, 'AppointmentsService.getById');
    }
  }

  /**
   * Get appointment with doctor and patient details
   */
  async getByIdWithDetails(id: string): Promise<AppointmentWithDetails> {
    try {
      const appointment = await this.getById(id);
      const doctor = initialDoctors.find((d) => d.id === appointment.doctorId);
      const patient = initialPatients.find((p) => p.id === appointment.patientId);

      return {
        ...appointment,
        doctor: doctor
          ? {
              firstName: doctor.firstName,
              lastName: doctor.lastName,
              field: doctor.field,
            }
          : undefined,
        patient: patient
          ? {
              firstName: patient.firstName,
              lastName: patient.lastName,
            }
          : undefined,
      };
    } catch (error) {
      return this.handleError(error, 'AppointmentsService.getByIdWithDetails');
    }
  }

  /**
   * Check if doctor has a conflicting appointment
   */
  async checkConflict(
    doctorId: string,
    date: Date,
    time: string,
    excludeAppointmentId?: string
  ): Promise<boolean> {
    try {
      this.log('Checking appointment conflict', { doctorId, date, time });
      await this.delay(200);

      const conflict = this.appointments.some(
        (apt) =>
          apt.doctorId === doctorId &&
          isSameDay(new Date(apt.visitDate), date) &&
          apt.visitTime === time &&
          apt.visitStatus !== AppointmentStatus.CANCELLED &&
          apt.id !== excludeAppointmentId
      );

      this.log('Conflict check result', { hasConflict: conflict });
      return conflict;
    } catch (error) {
      return this.handleError(error, 'AppointmentsService.checkConflict');
    }
  }

  /**
   * Create new appointment
   */
  async create(input: CreateAppointmentInput): Promise<Appointment> {
    try {
      this.log('Creating new appointment', { input });

      // Check for conflicts before creating
      const hasConflict = await this.checkConflict(
        input.doctorId,
        input.visitDate,
        input.visitTime
      );

      if (hasConflict) {
        throw new Error('Doctor already has an appointment at this time');
      }

      await this.delay();

      const newAppointment: Appointment = {
        ...input,
        id: uuidv4(),
        visitStatus: AppointmentStatus.SCHEDULED,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      this.appointments.push(newAppointment);
      this.log('Appointment created successfully', { id: newAppointment.id });
      return newAppointment;
    } catch (error) {
      return this.handleError(error, 'AppointmentsService.create');
    }
  }

  /**
   * Update appointment
   */
  async update(id: string, input: UpdateAppointmentInput): Promise<Appointment> {
    try {
      this.log('Updating appointment', { id, input });

      // If updating time/date, check for conflicts
      if (input.visitDate || input.visitTime) {
        const current = await this.getById(id);
        const newDate = input.visitDate || current.visitDate;
        const newTime = input.visitTime || current.visitTime;

        const hasConflict = await this.checkConflict(
          current.doctorId,
          newDate,
          newTime,
          id // Exclude current appointment from conflict check
        );

        if (hasConflict) {
          throw new Error('Doctor already has an appointment at this time');
        }
      }

      await this.delay();

      const index = this.appointments.findIndex((a) => a.id === id);
      if (index === -1) {
        throw new Error(`Appointment with ID ${id} not found`);
      }

      this.appointments[index] = {
        ...this.appointments[index],
        ...input,
        updatedAt: new Date(),
      };

      this.log('Appointment updated successfully', { id });
      return this.appointments[index];
    } catch (error) {
      return this.handleError(error, 'AppointmentsService.update');
    }
  }

  /**
   * Update appointment status
   */
  async updateStatus(id: string, status: AppointmentStatus): Promise<Appointment> {
    return this.update(id, { visitStatus: status });
  }

  /**
   * Delete appointment (or mark as cancelled)
   */
  async delete(id: string): Promise<void> {
    try {
      this.log('Deleting appointment', { id });
      await this.delay();

      // Instead of hard delete, mark as cancelled
      await this.updateStatus(id, AppointmentStatus.CANCELLED);

      this.log('Appointment cancelled successfully', { id });
    } catch (error) {
      return this.handleError(error, 'AppointmentsService.delete');
    }
  }

  /**
   * Get appointments by doctor
   */
  async getByDoctor(doctorId: string): Promise<Appointment[]> {
    try {
      this.log('Fetching appointments by doctor', { doctorId });
      await this.delay();

      return this.appointments.filter((a) => a.doctorId === doctorId);
    } catch (error) {
      return this.handleError(error, 'AppointmentsService.getByDoctor');
    }
  }

  /**
   * Get appointments by patient
   */
  async getByPatient(patientId: string): Promise<Appointment[]> {
    try {
      this.log('Fetching appointments by patient', { patientId });
      await this.delay();

      return this.appointments.filter((a) => a.patientId === patientId);
    } catch (error) {
      return this.handleError(error, 'AppointmentsService.getByPatient');
    }
  }

  /**
   * Get appointments by date range
   */
  async getByDateRange(startDate: Date, endDate: Date): Promise<Appointment[]> {
    try {
      this.log('Fetching appointments by date range', { startDate, endDate });
      await this.delay();

      return this.appointments.filter((a) => {
        const aptDate = new Date(a.visitDate);
        return aptDate >= startDate && aptDate <= endDate;
      });
    } catch (error) {
      return this.handleError(error, 'AppointmentsService.getByDateRange');
    }
  }

  /**
   * Get appointments by status
   */
  async getByStatus(status: AppointmentStatus): Promise<Appointment[]> {
    try {
      this.log('Fetching appointments by status', { status });
      await this.delay();

      return this.appointments.filter((a) => a.visitStatus === status);
    } catch (error) {
      return this.handleError(error, 'AppointmentsService.getByStatus');
    }
  }
}

export const appointmentsService = new AppointmentsService();
