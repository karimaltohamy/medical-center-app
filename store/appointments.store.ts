import { create } from 'zustand';
import { Appointment, CreateAppointmentInput, UpdateAppointmentInput } from '@/types/models/Appointment';
import { AppointmentStatus } from '@/types/enums/AppointmentStatus';
import { appointmentsService } from '@/services';

interface AppointmentsState {
  appointments: Appointment[];
  selectedAppointment: Appointment | null;
  isLoading: boolean;
  error: string | null;
  filterStatus: AppointmentStatus | null;

  // Actions
  fetchAppointments: () => Promise<void>;
  getAppointmentById: (id: string) => Promise<void>;
  createAppointment: (data: CreateAppointmentInput) => Promise<Appointment>;
  updateAppointment: (id: string, data: UpdateAppointmentInput) => Promise<Appointment>;
  updateAppointmentStatus: (id: string, status: AppointmentStatus) => Promise<void>;
  deleteAppointment: (id: string) => Promise<void>;
  checkConflict: (doctorId: string, date: Date, time: string, excludeId?: string) => Promise<boolean>;
  getAppointmentsByDoctor: (doctorId: string) => Appointment[];
  getAppointmentsByPatient: (patientId: string) => Appointment[];
  setFilterStatus: (status: AppointmentStatus | null) => void;
  getFilteredAppointments: () => Appointment[];
  clearError: () => void;
  clearSelected: () => void;
}

export const useAppointmentsStore = create<AppointmentsState>((set, get) => ({
  appointments: [],
  selectedAppointment: null,
  isLoading: false,
  error: null,
  filterStatus: null,

  fetchAppointments: async () => {
    set({ isLoading: true, error: null });
    try {
      const appointments = await appointmentsService.getAll();
      set({ appointments, isLoading: false });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to fetch appointments';
      set({ error: errorMessage, isLoading: false });
      throw error;
    }
  },

  getAppointmentById: async (id: string) => {
    set({ isLoading: true, error: null });
    try {
      const appointment = await appointmentsService.getById(id);
      set({ selectedAppointment: appointment, isLoading: false });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to fetch appointment';
      set({ error: errorMessage, isLoading: false });
      throw error;
    }
  },

  createAppointment: async (data: CreateAppointmentInput) => {
    set({ isLoading: true, error: null });
    try {
      const newAppointment = await appointmentsService.create(data);
      set((state) => ({
        appointments: [...state.appointments, newAppointment],
        isLoading: false,
      }));
      return newAppointment;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to create appointment';
      set({ error: errorMessage, isLoading: false });
      throw error;
    }
  },

  updateAppointment: async (id: string, data: UpdateAppointmentInput) => {
    set({ isLoading: true, error: null });
    try {
      const updatedAppointment = await appointmentsService.update(id, data);
      set((state) => ({
        appointments: state.appointments.map((a) => (a.id === id ? updatedAppointment : a)),
        selectedAppointment: state.selectedAppointment?.id === id ? updatedAppointment : state.selectedAppointment,
        isLoading: false,
      }));
      return updatedAppointment;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to update appointment';
      set({ error: errorMessage, isLoading: false });
      throw error;
    }
  },

  updateAppointmentStatus: async (id: string, status: AppointmentStatus) => {
    set({ isLoading: true, error: null });
    try {
      await appointmentsService.updateStatus(id, status);
      set((state) => ({
        appointments: state.appointments.map((a) =>
          a.id === id ? { ...a, visitStatus: status } : a
        ),
        selectedAppointment:
          state.selectedAppointment?.id === id
            ? { ...state.selectedAppointment, visitStatus: status }
            : state.selectedAppointment,
        isLoading: false,
      }));
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to update status';
      set({ error: errorMessage, isLoading: false });
      throw error;
    }
  },

  deleteAppointment: async (id: string) => {
    set({ isLoading: true, error: null });
    try {
      await appointmentsService.delete(id);
      // Service marks as cancelled, so update local state
      set((state) => ({
        appointments: state.appointments.map((a) =>
          a.id === id ? { ...a, visitStatus: AppointmentStatus.CANCELLED } : a
        ),
        isLoading: false,
      }));
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to delete appointment';
      set({ error: errorMessage, isLoading: false });
      throw error;
    }
  },

  checkConflict: async (doctorId: string, date: Date, time: string, excludeId?: string) => {
    try {
      return await appointmentsService.checkConflict(doctorId, date, time, excludeId);
    } catch (error) {
      throw error;
    }
  },

  getAppointmentsByDoctor: (doctorId: string) => {
    const { appointments } = get();
    return appointments.filter((a) => a.doctorId === doctorId);
  },

  getAppointmentsByPatient: (patientId: string) => {
    const { appointments } = get();
    return appointments.filter((a) => a.patientId === patientId);
  },

  setFilterStatus: (status: AppointmentStatus | null) => {
    set({ filterStatus: status });
  },

  getFilteredAppointments: () => {
    const { appointments, filterStatus } = get();

    if (!filterStatus) {
      return appointments;
    }

    return appointments.filter((a) => a.visitStatus === filterStatus);
  },

  clearError: () => {
    set({ error: null });
  },

  clearSelected: () => {
    set({ selectedAppointment: null });
  },
}));
