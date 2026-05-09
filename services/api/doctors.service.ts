import { BaseService } from './base.service';
import { Doctor, CreateDoctorInput, UpdateDoctorInput, DoctorWithUnit } from '@/types/models/Doctor';
import { initialDoctors } from '@/data/doctors.data';
import { initialUnits } from '@/data/units.data';
import { v4 as uuidv4 } from 'uuid';

class DoctorsService extends BaseService {
  private doctors: Doctor[] = [...initialDoctors];

  /**
   * Get all doctors
   */
  async getAll(): Promise<Doctor[]> {
    try {
      this.log('Fetching all doctors');
      await this.delay();
      return [...this.doctors];
    } catch (error) {
      return this.handleError(error, 'DoctorsService.getAll');
    }
  }

  /**
   * Get doctor by ID
   */
  async getById(id: string): Promise<Doctor> {
    try {
      this.log('Fetching doctor by ID', { id });
      await this.delay();

      const doctor = this.doctors.find((d) => d.id === id);
      if (!doctor) {
        throw new Error(`Doctor with ID ${id} not found`);
      }

      return doctor;
    } catch (error) {
      return this.handleError(error, 'DoctorsService.getById');
    }
  }

  /**
   * Get doctor with unit details
   */
  async getByIdWithUnit(id: string): Promise<DoctorWithUnit> {
    try {
      const doctor = await this.getById(id);
      const unit = initialUnits.find((u) => u.id === doctor.unitId);

      return {
        ...doctor,
        unit: unit
          ? {
              unitName: unit.unitName,
              category: unit.category,
              floor: unit.floor,
            }
          : undefined,
      };
    } catch (error) {
      return this.handleError(error, 'DoctorsService.getByIdWithUnit');
    }
  }

  /**
   * Create new doctor
   */
  async create(input: CreateDoctorInput): Promise<Doctor> {
    try {
      this.log('Creating new doctor', { input });
      await this.delay();

      const newDoctor: Doctor = {
        ...input,
        id: uuidv4(),
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      this.doctors.push(newDoctor);
      this.log('Doctor created successfully', { id: newDoctor.id });
      return newDoctor;
    } catch (error) {
      return this.handleError(error, 'DoctorsService.create');
    }
  }

  /**
   * Update existing doctor
   */
  async update(id: string, input: UpdateDoctorInput): Promise<Doctor> {
    try {
      this.log('Updating doctor', { id, input });
      await this.delay();

      const index = this.doctors.findIndex((d) => d.id === id);
      if (index === -1) {
        throw new Error(`Doctor with ID ${id} not found`);
      }

      this.doctors[index] = {
        ...this.doctors[index],
        ...input,
        updatedAt: new Date(),
      };

      this.log('Doctor updated successfully', { id });
      return this.doctors[index];
    } catch (error) {
      return this.handleError(error, 'DoctorsService.update');
    }
  }

  /**
   * Delete doctor
   */
  async delete(id: string): Promise<void> {
    try {
      this.log('Deleting doctor', { id });
      await this.delay();

      const index = this.doctors.findIndex((d) => d.id === id);
      if (index === -1) {
        throw new Error(`Doctor with ID ${id} not found`);
      }

      this.doctors.splice(index, 1);
      this.log('Doctor deleted successfully', { id });
    } catch (error) {
      return this.handleError(error, 'DoctorsService.delete');
    }
  }

  /**
   * Search doctors by field/specialty
   */
  async searchByField(field: string): Promise<Doctor[]> {
    try {
      this.log('Searching doctors by field', { field });
      await this.delay();

      const results = this.doctors.filter((d) =>
        d.field.toLowerCase().includes(field.toLowerCase())
      );

      return results;
    } catch (error) {
      return this.handleError(error, 'DoctorsService.searchByField');
    }
  }

  /**
   * Get doctors by unit
   */
  async getByUnit(unitId: string): Promise<Doctor[]> {
    try {
      this.log('Fetching doctors by unit', { unitId });
      await this.delay();

      return this.doctors.filter((d) => d.unitId === unitId);
    } catch (error) {
      return this.handleError(error, 'DoctorsService.getByUnit');
    }
  }
}

export const doctorsService = new DoctorsService();
