import { BaseService } from './base.service';
import { Patient, CreatePatientInput, UpdatePatientInput } from '@/types/models/Patient';
import { initialPatients } from '@/data/patients.data';
import { v4 as uuidv4 } from 'uuid';

class PatientsService extends BaseService {
  private patients: Patient[] = [...initialPatients];

  /**
   * Get all patients
   */
  async getAll(): Promise<Patient[]> {
    try {
      this.log('Fetching all patients');
      await this.delay();
      return [...this.patients];
    } catch (error) {
      return this.handleError(error, 'PatientsService.getAll');
    }
  }

  /**
   * Get patient by ID
   */
  async getById(id: string): Promise<Patient> {
    try {
      this.log('Fetching patient by ID', { id });
      await this.delay();

      const patient = this.patients.find((p) => p.id === id);
      if (!patient) {
        throw new Error(`Patient with ID ${id} not found`);
      }

      return patient;
    } catch (error) {
      return this.handleError(error, 'PatientsService.getById');
    }
  }

  /**
   * Create new patient
   */
  async create(input: CreatePatientInput): Promise<Patient> {
    try {
      this.log('Creating new patient', { input });
      await this.delay();

      const newPatient: Patient = {
        ...input,
        id: uuidv4(),
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      this.patients.push(newPatient);
      this.log('Patient created successfully', { id: newPatient.id });
      return newPatient;
    } catch (error) {
      return this.handleError(error, 'PatientsService.create');
    }
  }

  /**
   * Update existing patient
   */
  async update(id: string, input: UpdatePatientInput): Promise<Patient> {
    try {
      this.log('Updating patient', { id, input });
      await this.delay();

      const index = this.patients.findIndex((p) => p.id === id);
      if (index === -1) {
        throw new Error(`Patient with ID ${id} not found`);
      }

      this.patients[index] = {
        ...this.patients[index],
        ...input,
        updatedAt: new Date(),
      };

      this.log('Patient updated successfully', { id });
      return this.patients[index];
    } catch (error) {
      return this.handleError(error, 'PatientsService.update');
    }
  }

  /**
   * Delete patient
   */
  async delete(id: string): Promise<void> {
    try {
      this.log('Deleting patient', { id });
      await this.delay();

      const index = this.patients.findIndex((p) => p.id === id);
      if (index === -1) {
        throw new Error(`Patient with ID ${id} not found`);
      }

      this.patients.splice(index, 1);
      this.log('Patient deleted successfully', { id });
    } catch (error) {
      return this.handleError(error, 'PatientsService.delete');
    }
  }

  /**
   * Search patients by name
   */
  async searchByName(query: string): Promise<Patient[]> {
    try {
      this.log('Searching patients by name', { query });
      await this.delay();

      const lowerQuery = query.toLowerCase();
      const results = this.patients.filter(
        (p) =>
          p.firstName.toLowerCase().includes(lowerQuery) ||
          p.lastName.toLowerCase().includes(lowerQuery)
      );

      return results;
    } catch (error) {
      return this.handleError(error, 'PatientsService.searchByName');
    }
  }

  /**
   * Get patients by blood group
   */
  async getByBloodGroup(bloodGroup: string): Promise<Patient[]> {
    try {
      this.log('Fetching patients by blood group', { bloodGroup });
      await this.delay();

      return this.patients.filter((p) => p.bloodGroup === bloodGroup);
    } catch (error) {
      return this.handleError(error, 'PatientsService.getByBloodGroup');
    }
  }
}

export const patientsService = new PatientsService();
