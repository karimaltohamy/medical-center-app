import { create } from 'zustand';
import { Doctor, CreateDoctorInput, UpdateDoctorInput } from '@/types/models/Doctor';
import { doctorsService } from '@/services';

interface DoctorsState {
  doctors: Doctor[];
  selectedDoctor: Doctor | null;
  isLoading: boolean;
  error: string | null;
  searchQuery: string;
  filterField: string | null;

  // Actions
  fetchDoctors: () => Promise<void>;
  getDoctorById: (id: string) => Promise<void>;
  createDoctor: (data: CreateDoctorInput) => Promise<Doctor>;
  updateDoctor: (id: string, data: UpdateDoctorInput) => Promise<Doctor>;
  deleteDoctor: (id: string) => Promise<void>;
  setSearchQuery: (query: string) => void;
  setFilterField: (field: string | null) => void;
  getFilteredDoctors: () => Doctor[];
  clearError: () => void;
  clearSelected: () => void;
}

export const useDoctorsStore = create<DoctorsState>((set, get) => ({
  doctors: [],
  selectedDoctor: null,
  isLoading: false,
  error: null,
  searchQuery: '',
  filterField: null,

  fetchDoctors: async () => {
    set({ isLoading: true, error: null });
    try {
      const doctors = await doctorsService.getAll();
      set({ doctors, isLoading: false });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to fetch doctors';
      set({ error: errorMessage, isLoading: false });
      throw error;
    }
  },

  getDoctorById: async (id: string) => {
    set({ isLoading: true, error: null });
    try {
      const doctor = await doctorsService.getById(id);
      set({ selectedDoctor: doctor, isLoading: false });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to fetch doctor';
      set({ error: errorMessage, isLoading: false });
      throw error;
    }
  },

  createDoctor: async (data: CreateDoctorInput) => {
    set({ isLoading: true, error: null });
    try {
      const newDoctor = await doctorsService.create(data);
      set((state) => ({
        doctors: [...state.doctors, newDoctor],
        isLoading: false,
      }));
      return newDoctor;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to create doctor';
      set({ error: errorMessage, isLoading: false });
      throw error;
    }
  },

  updateDoctor: async (id: string, data: UpdateDoctorInput) => {
    set({ isLoading: true, error: null });
    try {
      const updatedDoctor = await doctorsService.update(id, data);
      set((state) => ({
        doctors: state.doctors.map((d) => (d.id === id ? updatedDoctor : d)),
        selectedDoctor: state.selectedDoctor?.id === id ? updatedDoctor : state.selectedDoctor,
        isLoading: false,
      }));
      return updatedDoctor;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to update doctor';
      set({ error: errorMessage, isLoading: false });
      throw error;
    }
  },

  deleteDoctor: async (id: string) => {
    set({ isLoading: true, error: null });
    try {
      await doctorsService.delete(id);
      set((state) => ({
        doctors: state.doctors.filter((d) => d.id !== id),
        selectedDoctor: state.selectedDoctor?.id === id ? null : state.selectedDoctor,
        isLoading: false,
      }));
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to delete doctor';
      set({ error: errorMessage, isLoading: false });
      throw error;
    }
  },

  setSearchQuery: (query: string) => {
    set({ searchQuery: query });
  },

  setFilterField: (field: string | null) => {
    set({ filterField: field });
  },

  getFilteredDoctors: () => {
    const { doctors, searchQuery, filterField } = get();
    let filtered = doctors;

    // Apply search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (d) =>
          d.firstName.toLowerCase().includes(query) ||
          d.lastName.toLowerCase().includes(query) ||
          d.field.toLowerCase().includes(query)
      );
    }

    // Apply field filter
    if (filterField) {
      filtered = filtered.filter((d) => d.field === filterField);
    }

    return filtered;
  },

  clearError: () => {
    set({ error: null });
  },

  clearSelected: () => {
    set({ selectedDoctor: null });
  },
}));
