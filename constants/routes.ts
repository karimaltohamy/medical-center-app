export const routes = {
  // Auth routes
  AUTH: {
    LOGIN: '/(auth)/login',
  },

  // Admin routes
  ADMIN: {
    DASHBOARD: '/(admin)/dashboard',
    DOCTORS: '/(admin)/doctors',
    DOCTORS_CREATE: '/(admin)/doctors/create',
    DOCTORS_DETAIL: (id: string) => `/(admin)/doctors/${id}`,
    PATIENTS: '/(admin)/patients',
    PATIENTS_CREATE: '/(admin)/patients/create',
    PATIENTS_DETAIL: (id: string) => `/(admin)/patients/${id}`,
    APPOINTMENTS: '/(admin)/appointments',
    APPOINTMENTS_CREATE: '/(admin)/appointments/create',
    APPOINTMENTS_DETAIL: (id: string) => `/(admin)/appointments/${id}`,
    UNITS: '/(admin)/units',
    UNITS_CREATE: '/(admin)/units/create',
    REPORTS: '/(admin)/reports',
  },

  // Doctor routes
  DOCTOR: {
    DASHBOARD: '/(doctor)/dashboard',
    SCHEDULE: '/(doctor)/schedule',
    PATIENTS: '/(doctor)/patients',
    PATIENTS_DETAIL: (id: string) => `/(doctor)/patients/${id}`,
    REPORTS: '/(doctor)/reports',
    REPORTS_CREATE: '/(doctor)/reports/create',
  },

  // Patient routes
  PATIENT: {
    DASHBOARD: '/(patient)/dashboard',
    APPOINTMENTS: '/(patient)/appointments',
    APPOINTMENTS_BOOK: '/(patient)/appointments/book',
    DOCTORS: '/(patient)/doctors',
    DOCTORS_DETAIL: (id: string) => `/(patient)/doctors/${id}`,
    REPORTS: '/(patient)/reports',
  },
} as const;
