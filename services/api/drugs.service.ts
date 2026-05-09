import { BaseService } from './base.service';
import { Drug, CreateDrugInput, UpdateDrugInput } from '@/types/models/Drug';
import { initialDrugs } from '@/data/drugs.data';
import { v4 as uuidv4 } from 'uuid';

class DrugsService extends BaseService {
  private drugs: Drug[] = [...initialDrugs];

  /**
   * Get all drugs
   */
  async getAll(): Promise<Drug[]> {
    try {
      this.log('Fetching all drugs');
      await this.delay();
      return [...this.drugs];
    } catch (error) {
      return this.handleError(error, 'DrugsService.getAll');
    }
  }

  /**
   * Get drug by ID
   */
  async getById(id: string): Promise<Drug> {
    try {
      this.log('Fetching drug by ID', { id });
      await this.delay();

      const drug = this.drugs.find((d) => d.id === id);
      if (!drug) {
        throw new Error(`Drug with ID ${id} not found`);
      }

      return drug;
    } catch (error) {
      return this.handleError(error, 'DrugsService.getById');
    }
  }

  /**
   * Create new drug
   */
  async create(input: CreateDrugInput): Promise<Drug> {
    try {
      this.log('Creating new drug', { input });
      await this.delay();

      const newDrug: Drug = {
        ...input,
        id: uuidv4(),
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      this.drugs.push(newDrug);
      this.log('Drug created successfully', { id: newDrug.id });
      return newDrug;
    } catch (error) {
      return this.handleError(error, 'DrugsService.create');
    }
  }

  /**
   * Update existing drug
   */
  async update(id: string, input: UpdateDrugInput): Promise<Drug> {
    try {
      this.log('Updating drug', { id, input });
      await this.delay();

      const index = this.drugs.findIndex((d) => d.id === id);
      if (index === -1) {
        throw new Error(`Drug with ID ${id} not found`);
      }

      this.drugs[index] = {
        ...this.drugs[index],
        ...input,
        updatedAt: new Date(),
      };

      this.log('Drug updated successfully', { id });
      return this.drugs[index];
    } catch (error) {
      return this.handleError(error, 'DrugsService.update');
    }
  }

  /**
   * Delete drug
   */
  async delete(id: string): Promise<void> {
    try {
      this.log('Deleting drug', { id });
      await this.delay();

      const index = this.drugs.findIndex((d) => d.id === id);
      if (index === -1) {
        throw new Error(`Drug with ID ${id} not found`);
      }

      this.drugs.splice(index, 1);
      this.log('Drug deleted successfully', { id });
    } catch (error) {
      return this.handleError(error, 'DrugsService.delete');
    }
  }

  /**
   * Search drugs by name
   */
  async searchByName(query: string): Promise<Drug[]> {
    try {
      this.log('Searching drugs by name', { query });
      await this.delay();

      const lowerQuery = query.toLowerCase();
      const results = this.drugs.filter((d) =>
        d.drugName.toLowerCase().includes(lowerQuery)
      );

      return results;
    } catch (error) {
      return this.handleError(error, 'DrugsService.searchByName');
    }
  }
}

export const drugsService = new DrugsService();
