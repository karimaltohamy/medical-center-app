import { BaseService } from './base.service';
import { Unit, CreateUnitInput, UpdateUnitInput } from '@/types/models/Unit';
import { initialUnits } from '@/data/units.data';
import { v4 as uuidv4 } from 'uuid';

class UnitsService extends BaseService {
  private units: Unit[] = [...initialUnits];

  /**
   * Get all units
   */
  async getAll(): Promise<Unit[]> {
    try {
      this.log('Fetching all units');
      await this.delay();
      return [...this.units];
    } catch (error) {
      return this.handleError(error, 'UnitsService.getAll');
    }
  }

  /**
   * Get unit by ID
   */
  async getById(id: string): Promise<Unit> {
    try {
      this.log('Fetching unit by ID', { id });
      await this.delay();

      const unit = this.units.find((u) => u.id === id);
      if (!unit) {
        throw new Error(`Unit with ID ${id} not found`);
      }

      return unit;
    } catch (error) {
      return this.handleError(error, 'UnitsService.getById');
    }
  }

  /**
   * Create new unit
   */
  async create(input: CreateUnitInput): Promise<Unit> {
    try {
      this.log('Creating new unit', { input });
      await this.delay();

      const newUnit: Unit = {
        ...input,
        id: uuidv4(),
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      this.units.push(newUnit);
      this.log('Unit created successfully', { id: newUnit.id });
      return newUnit;
    } catch (error) {
      return this.handleError(error, 'UnitsService.create');
    }
  }

  /**
   * Update existing unit
   */
  async update(id: string, input: UpdateUnitInput): Promise<Unit> {
    try {
      this.log('Updating unit', { id, input });
      await this.delay();

      const index = this.units.findIndex((u) => u.id === id);
      if (index === -1) {
        throw new Error(`Unit with ID ${id} not found`);
      }

      this.units[index] = {
        ...this.units[index],
        ...input,
        updatedAt: new Date(),
      };

      this.log('Unit updated successfully', { id });
      return this.units[index];
    } catch (error) {
      return this.handleError(error, 'UnitsService.update');
    }
  }

  /**
   * Delete unit
   */
  async delete(id: string): Promise<void> {
    try {
      this.log('Deleting unit', { id });
      await this.delay();

      const index = this.units.findIndex((u) => u.id === id);
      if (index === -1) {
        throw new Error(`Unit with ID ${id} not found`);
      }

      this.units.splice(index, 1);
      this.log('Unit deleted successfully', { id });
    } catch (error) {
      return this.handleError(error, 'UnitsService.delete');
    }
  }

  /**
   * Get units by category
   */
  async getByCategory(category: string): Promise<Unit[]> {
    try {
      this.log('Fetching units by category', { category });
      await this.delay();

      return this.units.filter(
        (u) => u.category.toLowerCase() === category.toLowerCase()
      );
    } catch (error) {
      return this.handleError(error, 'UnitsService.getByCategory');
    }
  }

  /**
   * Get units by floor
   */
  async getByFloor(floor: number): Promise<Unit[]> {
    try {
      this.log('Fetching units by floor', { floor });
      await this.delay();

      return this.units.filter((u) => u.floor === floor);
    } catch (error) {
      return this.handleError(error, 'UnitsService.getByFloor');
    }
  }
}

export const unitsService = new UnitsService();
