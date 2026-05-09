export interface Unit {
  id: string;
  unitName: string;
  category: string; // e.g., "Emergency", "ICU", "General Ward"
  floor: number;
  contactNumber: string;
  createdAt: Date;
  updatedAt: Date;
}

export type CreateUnitInput = Omit<Unit, 'id' | 'createdAt' | 'updatedAt'>;
export type UpdateUnitInput = Partial<CreateUnitInput>;
