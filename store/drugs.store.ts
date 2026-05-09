import { create } from 'zustand';
import { Drug, CreateDrugInput, UpdateDrugInput } from '@/types/models/Drug';
import { drugsService } from '@/services';

interface DrugsState {
  drugs: Drug[];
  selectedDrug: Drug | null;
  isLoading: boolean;
  error: string | null;

  // Actions
  fetchDrugs: () => Promise<void>;
  getDrugById: (id: string) => Promise<void>;
  createDrug: (data: CreateDrugInput) => Promise<Drug>;
  updateDrug: (id: string, data: UpdateDrugInput) => Promise<Drug>;
  deleteDrug: (id: string) => Promise<void>;
  searchDrugs: (query: string) => Drug[];
  clearError: () => void;
  clearSelected: () => void;
}

export const useDrugsStore = create<DrugsState>((set, get) => ({
  drugs: [],
  selectedDrug: null,
  isLoading: false,
  error: null,

  fetchDrugs: async () => {
    set({ isLoading: true, error: null });
    try {
      const drugs = await drugsService.getAll();
      set({ drugs, isLoading: false });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to fetch drugs';
      set({ error: errorMessage, isLoading: false });
      throw error;
    }
  },

  getDrugById: async (id: string) => {
    set({ isLoading: true, error: null });
    try {
      const drug = await drugsService.getById(id);
      set({ selectedDrug: drug, isLoading: false });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to fetch drug';
      set({ error: errorMessage, isLoading: false });
      throw error;
    }
  },

  createDrug: async (data: CreateDrugInput) => {
    set({ isLoading: true, error: null });
    try {
      const newDrug = await drugsService.create(data);
      set((state) => ({
        drugs: [...state.drugs, newDrug],
        isLoading: false,
      }));
      return newDrug;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to create drug';
      set({ error: errorMessage, isLoading: false });
      throw error;
    }
  },

  updateDrug: async (id: string, data: UpdateDrugInput) => {
    set({ isLoading: true, error: null });
    try {
      const updatedDrug = await drugsService.update(id, data);
      set((state) => ({
        drugs: state.drugs.map((d) => (d.id === id ? updatedDrug : d)),
        selectedDrug: state.selectedDrug?.id === id ? updatedDrug : state.selectedDrug,
        isLoading: false,
      }));
      return updatedDrug;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to update drug';
      set({ error: errorMessage, isLoading: false });
      throw error;
    }
  },

  deleteDrug: async (id: string) => {
    set({ isLoading: true, error: null });
    try {
      await drugsService.delete(id);
      set((state) => ({
        drugs: state.drugs.filter((d) => d.id !== id),
        selectedDrug: state.selectedDrug?.id === id ? null : state.selectedDrug,
        isLoading: false,
      }));
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to delete drug';
      set({ error: errorMessage, isLoading: false });
      throw error;
    }
  },

  searchDrugs: (query: string) => {
    const { drugs } = get();
    if (!query.trim()) return drugs;
    const lowerQuery = query.toLowerCase();
    return drugs.filter(
      (d) =>
        d.drugName.toLowerCase().includes(lowerQuery) ||
        d.description.toLowerCase().includes(lowerQuery)
    );
  },

  clearError: () => {
    set({ error: null });
  },

  clearSelected: () => {
    set({ selectedDrug: null });
  },
}));
