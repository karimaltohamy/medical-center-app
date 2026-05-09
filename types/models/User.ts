import { Role } from '../enums/Role';

export interface User {
  id: string;
  email: string;
  password: string; // Plain text for demo (never do this in production!)
  role: Role;
  firstName: string;
  lastName: string;
  doctorId?: string; // Reference to Doctor if role is DOCTOR
  patientId?: string; // Reference to Patient if role is PATIENT
  createdAt: Date;
  updatedAt: Date;
}

export type CreateUserInput = Omit<User, 'id' | 'createdAt' | 'updatedAt'>;
export type UpdateUserInput = Partial<CreateUserInput>;
export type UserWithoutPassword = Omit<User, 'password'>;
