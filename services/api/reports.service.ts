import { BaseService } from './base.service';
import { Report, CreateReportInput, UpdateReportInput, ReportWithDetails } from '@/types/models/Report';
import { ReportDrug, CreateReportDrugInput } from '@/types/models/ReportDrug';
import { initialReports, initialReportDrugs } from '@/data/reports.data';
import { initialAppointments } from '@/data/appointments.data';
import { initialDoctors } from '@/data/doctors.data';
import { initialPatients } from '@/data/patients.data';
import { initialDrugs } from '@/data/drugs.data';
import { v4 as uuidv4 } from 'uuid';

class ReportsService extends BaseService {
  private reports: Report[] = [...initialReports];
  private reportDrugs: ReportDrug[] = [...initialReportDrugs];

  /**
   * Get all reports
   */
  async getAll(): Promise<Report[]> {
    try {
      this.log('Fetching all reports');
      await this.delay();
      return [...this.reports];
    } catch (error) {
      return this.handleError(error, 'ReportsService.getAll');
    }
  }

  /**
   * Get report by ID
   */
  async getById(id: string): Promise<Report> {
    try {
      this.log('Fetching report by ID', { id });
      await this.delay();

      const report = this.reports.find((r) => r.id === id);
      if (!report) {
        throw new Error(`Report with ID ${id} not found`);
      }

      return report;
    } catch (error) {
      return this.handleError(error, 'ReportsService.getById');
    }
  }

  /**
   * Get report with full details (visit, drugs, etc.)
   */
  async getByIdWithDetails(id: string): Promise<ReportWithDetails> {
    try {
      const report = await this.getById(id);
      const visit = initialAppointments.find((a) => a.id === report.visitId);

      let visitDetails;
      if (visit) {
        const doctor = initialDoctors.find((d) => d.id === visit.doctorId);
        const patient = initialPatients.find((p) => p.id === visit.patientId);

        visitDetails = {
          visitDate: visit.visitDate,
          doctorName: doctor ? `${doctor.firstName} ${doctor.lastName}` : 'Unknown',
          patientName: patient ? `${patient.firstName} ${patient.lastName}` : 'Unknown',
        };
      }

      // Get prescribed drugs
      const reportDrugEntries = this.reportDrugs.filter((rd) => rd.reportId === id);
      const drugs = reportDrugEntries.map((rd) => {
        const drug = initialDrugs.find((d) => d.id === rd.drugId);
        return {
          drugId: rd.drugId,
          drugName: drug?.drugName || 'Unknown',
          price: drug?.price || 0,
          instructions: rd.instructions,
        };
      });

      return {
        ...report,
        visit: visitDetails,
        drugs,
      };
    } catch (error) {
      return this.handleError(error, 'ReportsService.getByIdWithDetails');
    }
  }

  /**
   * Create new report
   */
  async create(input: CreateReportInput): Promise<Report> {
    try {
      this.log('Creating new report', { input });
      await this.delay();

      const newReport: Report = {
        ...input,
        id: uuidv4(),
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      this.reports.push(newReport);
      this.log('Report created successfully', { id: newReport.id });
      return newReport;
    } catch (error) {
      return this.handleError(error, 'ReportsService.create');
    }
  }

  /**
   * Update existing report
   */
  async update(id: string, input: UpdateReportInput): Promise<Report> {
    try {
      this.log('Updating report', { id, input });
      await this.delay();

      const index = this.reports.findIndex((r) => r.id === id);
      if (index === -1) {
        throw new Error(`Report with ID ${id} not found`);
      }

      this.reports[index] = {
        ...this.reports[index],
        ...input,
        updatedAt: new Date(),
      };

      this.log('Report updated successfully', { id });
      return this.reports[index];
    } catch (error) {
      return this.handleError(error, 'ReportsService.update');
    }
  }

  /**
   * Delete report
   */
  async delete(id: string): Promise<void> {
    try {
      this.log('Deleting report', { id });
      await this.delay();

      const index = this.reports.findIndex((r) => r.id === id);
      if (index === -1) {
        throw new Error(`Report with ID ${id} not found`);
      }

      // Also delete associated report drugs
      this.reportDrugs = this.reportDrugs.filter((rd) => rd.reportId !== id);

      this.reports.splice(index, 1);
      this.log('Report deleted successfully', { id });
    } catch (error) {
      return this.handleError(error, 'ReportsService.delete');
    }
  }

  /**
   * Get reports by visit/appointment
   */
  async getByVisit(visitId: string): Promise<Report[]> {
    try {
      this.log('Fetching reports by visit', { visitId });
      await this.delay();

      return this.reports.filter((r) => r.visitId === visitId);
    } catch (error) {
      return this.handleError(error, 'ReportsService.getByVisit');
    }
  }

  /**
   * Add drug to report
   */
  async addDrug(input: CreateReportDrugInput): Promise<void> {
    try {
      this.log('Adding drug to report', { input });
      await this.delay();

      // Check if drug already exists for this report
      const exists = this.reportDrugs.some(
        (rd) => rd.reportId === input.reportId && rd.drugId === input.drugId
      );

      if (exists) {
        throw new Error('This drug is already prescribed in this report');
      }

      this.reportDrugs.push(input);
      this.log('Drug added to report successfully');
    } catch (error) {
      return this.handleError(error, 'ReportsService.addDrug');
    }
  }

  /**
   * Remove drug from report
   */
  async removeDrug(reportId: string, drugId: string): Promise<void> {
    try {
      this.log('Removing drug from report', { reportId, drugId });
      await this.delay();

      this.reportDrugs = this.reportDrugs.filter(
        (rd) => !(rd.reportId === reportId && rd.drugId === drugId)
      );

      this.log('Drug removed from report successfully');
    } catch (error) {
      return this.handleError(error, 'ReportsService.removeDrug');
    }
  }

  /**
   * Get drugs for a report
   */
  async getReportDrugs(reportId: string): Promise<ReportDrug[]> {
    try {
      this.log('Fetching drugs for report', { reportId });
      await this.delay();

      return this.reportDrugs.filter((rd) => rd.reportId === reportId);
    } catch (error) {
      return this.handleError(error, 'ReportsService.getReportDrugs');
    }
  }
}

export const reportsService = new ReportsService();
