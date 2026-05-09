import { create } from 'zustand';
import { Unit, CreateUnitInput, UpdateUnitInput } from '@/types/models/Unit';
import { unitsService } from '@/services';

interface UnitsState {
  units: Unit[];
  selectedUnit: Unit | null;
  isLoading: boolean;
  error: string | null;

  // Actions
  fetchUnits: () => Promise<void>;
  getUnitById: (id: string) => Promise<void>;
  createUnit: (data: CreateUnitInput) => Promise<Unit>;
  updateUnit: (id: string, data: UpdateUnitInput) => Promise<Unit>;
  deleteUnit: (id: string) => Promise<void>;
  clearError: () => void;
  clearSelected: () => void;
}

export const useUnitsStore = create<UnitsState>((set) => ({
  units: [],
  selectedUnit: null,
  isLoading: false,
  error: null,

  fetchUnits: async () => {
    set({ isLoading: true, error: null });
    try {
      const units = await unitsService.getAll();
      set({ units, isLoading: false });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to fetch units';
      set({ error: errorMessage, isLoading: false });
      throw error;
    }
  },

  getUnitById: async (id: string) => {
    set({ isLoading: true, error: null });
    try {
      const unit = await unitsService.getById(id);
      set({ selectedUnit: unit, isLoading: false });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to fetch unit';
      set({ error: errorMessage, isLoading: false });
      throw error;
    }
  },

  createUnit: async (data: CreateUnitInput) => {
    set({ isLoading: true, error: null });
    try {
      const newUnit = await unitsService.create(data);
      set((state) => ({
        units: [...state.units, newUnit],
        isLoading: false,
      }));
      return newUnit;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to create unit';
      set({ error: errorMessage, isLoading: false });
      throw error;
    }
  },

  updateUnit: async (id: string, data: UpdateUnitInput) => {
    set({ isLoading: true, error: null });
    try {
      const updatedUnit = await unitsService.update(id, data);
      set((state) => ({
        units: state.units.map((u) => (u.id === id ? updatedUnit : u)),
        selectedUnit: state.selectedUnit?.id === id ? updatedUnit : state.selectedUnit,
        isLoading: false,
      }));
      return updatedUnit;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to update unit';
      set({ error: errorMessage, isLoading: false });
      throw error;
    }
  },

  deleteUnit: async (id: string) => {
    set({ isLoading: true, error: null });
    try {
      await unitsService.delete(id);
      set((state) => ({
        units: state.units.filter((u) => u.id !== id),
        selectedUnit: state.selectedUnit?.id === id ? null : state.selectedUnit,
        isLoading: false,
      }));
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to delete unit';
      set({ error: errorMessage, isLoading: false });
      throw error;
    }
  },

  clearError: () => {
    set({ error: null });
  },

  clearSelected: () => {
    set({ selectedUnit: null });
  },
}));
