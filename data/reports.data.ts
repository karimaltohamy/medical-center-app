import { Report } from '@/types/models/Report';
import { ReportDrug } from '@/types/models/ReportDrug';

export const initialReports: Report[] = [
  {
    id: 'report-1',
    diagnosis: 'Hypertension - Stage 1',
    outcome: 'Patient advised to reduce sodium intake and start medication. Follow-up in 4 weeks.',
    visitId: 'appt-3',
    createdAt: new Date('2026-05-10'),
    updatedAt: new Date('2026-05-10'),
  },
  {
    id: 'report-2',
    diagnosis: 'Type 2 Diabetes Mellitus',
    outcome: 'Blood sugar levels slightly elevated. Medication adjusted. Continue diet and exercise plan.',
    visitId: 'appt-5',
    createdAt: new Date('2026-05-08'),
    updatedAt: new Date('2026-05-08'),
  },
  {
    id: 'report-3',
    diagnosis: 'Allergic Rhinitis',
    outcome: 'Seasonal allergies confirmed. Prescribed antihistamines and nasal spray.',
    visitId: 'appt-7',
    createdAt: new Date('2026-05-12'),
    updatedAt: new Date('2026-05-12'),
  },
  {
    id: 'report-4',
    diagnosis: 'Asthma - Well Controlled',
    outcome: 'Lung function test normal. Continue current medication regimen.',
    visitId: 'appt-9',
    createdAt: new Date('2026-05-14'),
    updatedAt: new Date('2026-05-14'),
  },
  {
    id: 'report-5',
    diagnosis: 'Hypothyroidism',
    outcome: 'TSH levels within normal range. Continue current dosage of thyroid medication.',
    visitId: 'appt-14',
    createdAt: new Date('2026-05-11'),
    updatedAt: new Date('2026-05-11'),
  },
];

export const initialReportDrugs: ReportDrug[] = [
  {
    reportId: 'report-1',
    drugId: 'drug-1',
    instructions: 'Take 10mg once daily in the morning',
  },
  {
    reportId: 'report-2',
    drugId: 'drug-2',
    instructions: 'Take 500mg twice daily with meals',
  },
  {
    reportId: 'report-3',
    drugId: 'drug-5',
    instructions: 'Take 200mg as needed for pain, maximum 3 times daily',
  },
  {
    reportId: 'report-4',
    drugId: 'drug-4',
    instructions: 'Use inhaler 2 puffs twice daily, and as needed for symptoms',
  },
  {
    reportId: 'report-5',
    drugId: 'drug-6',
    instructions: 'Take 75mcg once daily on empty stomach, 30 minutes before breakfast',
  },
];
