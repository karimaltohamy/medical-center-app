import { Sex } from '../enums/Sex';
import { BloodGroup } from '../enums/BloodGroup';

export interface Patient {
  id: string;
  firstName: string;
  lastName: string;
  sex: Sex;
  birthDate: Date;
  bloodGroup: BloodGroup;
  medicalNotes?: string;
  phone: string;
  email?: string;
  address?: string;
  emergencyContact?: string;
  photoUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

export type CreatePatientInput = Omit<Patient, 'id' | 'createdAt' | 'updatedAt'>;
export type UpdatePatientInput = Partial<CreatePatientInput>;
