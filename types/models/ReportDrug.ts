export interface ReportDrug {
  reportId: string;
  drugId: string;
  instructions: string; // Dosage and usage instructions
}

export type CreateReportDrugInput = ReportDrug;
