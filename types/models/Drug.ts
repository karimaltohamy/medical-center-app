export interface Drug {
  id: string;
  drugName: string;
  price: number;
  description?: string;
  manufacturer?: string;
  createdAt: Date;
  updatedAt: Date;
}

export type CreateDrugInput = Omit<Drug, 'id' | 'createdAt' | 'updatedAt'>;
export type UpdateDrugInput = Partial<CreateDrugInput>;
