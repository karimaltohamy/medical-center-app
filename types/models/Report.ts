export interface Report {
  id: string;
  diagnosis: string;
  outcome: string;
  visitId: string; // Reference to Appointment
  createdAt: Date;
  updatedAt: Date;
}

export type CreateReportInput = Omit<Report, 'id' | 'createdAt' | 'updatedAt'>;
export type UpdateReportInput = Partial<CreateReportInput>;

// Extended type with visit details
export interface ReportWithDetails extends Report {
  visit?: {
    visitDate: Date;
    doctorName: string;
    patientName: string;
  };
  drugs?: Array<{
    drugId: string;
    drugName: string;
    price: number;
    instructions: string;
  }>;
}
