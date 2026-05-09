export interface Doctor {
  id: string;
  firstName: string;
  lastName: string;
  field: string; // Specialty (e.g., "Cardiology", "Neurology")
  experienceYears: number;
  shiftTime: string; // e.g., "8:00 AM - 4:00 PM"
  unitId: string;
  photoUrl?: string; // Optional profile photo
  email?: string; // Optional contact email
  phone?: string; // Optional contact phone
  createdAt: Date;
  updatedAt: Date;
}

export type CreateDoctorInput = Omit<Doctor, 'id' | 'createdAt' | 'updatedAt'>;
export type UpdateDoctorInput = Partial<CreateDoctorInput>;

// Extended type with unit details
export interface DoctorWithUnit extends Doctor {
  unit?: {
    unitName: string;
    category: string;
    floor: number;
  };
}
