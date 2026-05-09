import { create } from 'zustand';
import { Report, CreateReportInput, UpdateReportInput } from '@/types/models/Report';
import { reportsService } from '@/services';

interface ReportsState {
  reports: Report[];
  selectedReport: Report | null;
  isLoading: boolean;
  error: string | null;

  // Actions
  fetchReports: () => Promise<void>;
  getReportById: (id: string) => Promise<void>;
  createReport: (data: CreateReportInput) => Promise<Report>;
  updateReport: (id: string, data: UpdateReportInput) => Promise<Report>;
  deleteReport: (id: string) => Promise<void>;
  getReportsByVisit: (visitId: string) => Report[];
  clearError: () => void;
  clearSelected: () => void;
}

export const useReportsStore = create<ReportsState>((set, get) => ({
  reports: [],
  selectedReport: null,
  isLoading: false,
  error: null,

  fetchReports: async () => {
    set({ isLoading: true, error: null });
    try {
      const reports = await reportsService.getAll();
      set({ reports, isLoading: false });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to fetch reports';
      set({ error: errorMessage, isLoading: false });
      throw error;
    }
  },

  getReportById: async (id: string) => {
    set({ isLoading: true, error: null });
    try {
      const report = await reportsService.getById(id);
      set({ selectedReport: report, isLoading: false });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to fetch report';
      set({ error: errorMessage, isLoading: false });
      throw error;
    }
  },

  createReport: async (data: CreateReportInput) => {
    set({ isLoading: true, error: null });
    try {
      const newReport = await reportsService.create(data);
      set((state) => ({
        reports: [...state.reports, newReport],
        isLoading: false,
      }));
      return newReport;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to create report';
      set({ error: errorMessage, isLoading: false });
      throw error;
    }
  },

  updateReport: async (id: string, data: UpdateReportInput) => {
    set({ isLoading: true, error: null });
    try {
      const updatedReport = await reportsService.update(id, data);
      set((state) => ({
        reports: state.reports.map((r) => (r.id === id ? updatedReport : r)),
        selectedReport: state.selectedReport?.id === id ? updatedReport : state.selectedReport,
        isLoading: false,
      }));
      return updatedReport;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to update report';
      set({ error: errorMessage, isLoading: false });
      throw error;
    }
  },

  deleteReport: async (id: string) => {
    set({ isLoading: true, error: null });
    try {
      await reportsService.delete(id);
      set((state) => ({
        reports: state.reports.filter((r) => r.id !== id),
        selectedReport: state.selectedReport?.id === id ? null : state.selectedReport,
        isLoading: false,
      }));
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to delete report';
      set({ error: errorMessage, isLoading: false });
      throw error;
    }
  },

  getReportsByVisit: (visitId: string) => {
    const { reports } = get();
    return reports.filter((r) => r.visitId === visitId);
  },

  clearError: () => {
    set({ error: null });
  },

  clearSelected: () => {
    set({ selectedReport: null });
  },
}));
