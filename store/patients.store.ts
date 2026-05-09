import { create } from 'zustand';
import { Patient, CreatePatientInput, UpdatePatientInput } from '@/types/models/Patient';
import { patientsService } from '@/services';

interface PatientsState {
  patients: Patient[];
  selectedPatient: Patient | null;
  isLoading: boolean;
  error: string | null;
  searchQuery: string;

  // Actions
  fetchPatients: () => Promise<void>;
  getPatientById: (id: string) => Promise<void>;
  createPatient: (data: CreatePatientInput) => Promise<Patient>;
  updatePatient: (id: string, data: UpdatePatientInput) => Promise<Patient>;
  deletePatient: (id: string) => Promise<void>;
  setSearchQuery: (query: string) => void;
  getFilteredPatients: () => Patient[];
  clearError: () => void;
  clearSelected: () => void;
}

export const usePatientsStore = create<PatientsState>((set, get) => ({
  patients: [],
  selectedPatient: null,
  isLoading: false,
  error: null,
  searchQuery: '',

  fetchPatients: async () => {
    set({ isLoading: true, error: null });
    try {
      const patients = await patientsService.getAll();
      set({ patients, isLoading: false });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to fetch patients';
      set({ error: errorMessage, isLoading: false });
      throw error;
    }
  },

  getPatientById: async (id: string) => {
    set({ isLoading: true, error: null });
    try {
      const patient = await patientsService.getById(id);
      set({ selectedPatient: patient, isLoading: false });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to fetch patient';
      set({ error: errorMessage, isLoading: false });
      throw error;
    }
  },

  createPatient: async (data: CreatePatientInput) => {
    set({ isLoading: true, error: null });
    try {
      const newPatient = await patientsService.create(data);
      set((state) => ({
        patients: [...state.patients, newPatient],
        isLoading: false,
      }));
      return newPatient;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to create patient';
      set({ error: errorMessage, isLoading: false });
      throw error;
    }
  },

  updatePatient: async (id: string, data: UpdatePatientInput) => {
    set({ isLoading: true, error: null });
    try {
      const updatedPatient = await patientsService.update(id, data);
      set((state) => ({
        patients: state.patients.map((p) => (p.id === id ? updatedPatient : p)),
        selectedPatient: state.selectedPatient?.id === id ? updatedPatient : state.selectedPatient,
        isLoading: false,
      }));
      return updatedPatient;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to update patient';
      set({ error: errorMessage, isLoading: false });
      throw error;
    }
  },

  deletePatient: async (id: string) => {
    set({ isLoading: true, error: null });
    try {
      await patientsService.delete(id);
      set((state) => ({
        patients: state.patients.filter((p) => p.id !== id),
        selectedPatient: state.selectedPatient?.id === id ? null : state.selectedPatient,
        isLoading: false,
      }));
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to delete patient';
      set({ error: errorMessage, isLoading: false });
      throw error;
    }
  },

  setSearchQuery: (query: string) => {
    set({ searchQuery: query });
  },

  getFilteredPatients: () => {
    const { patients, searchQuery } = get();

    if (!searchQuery.trim()) {
      return patients;
    }

    const query = searchQuery.toLowerCase();
    return patients.filter(
      (p) =>
        p.firstName.toLowerCase().includes(query) ||
        p.lastName.toLowerCase().includes(query) ||
        p.phone.includes(query) ||
        p.email?.toLowerCase().includes(query)
    );
  },

  clearError: () => {
    set({ error: null });
  },

  clearSelected: () => {
    set({ selectedPatient: null });
  },
}));
