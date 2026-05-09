export const config = {
  app: {
    name: 'Medical Center',
    version: '1.0.0',
  },
  api: {
    simulatedDelay: 500, // milliseconds
  },
  appointment: {
    slotDuration: 30, // minutes
    maxAdvanceBooking: 90, // days
  },
  pagination: {
    defaultPageSize: 20,
  },
  dateFormat: {
    display: 'MMM dd, yyyy',
    input: 'yyyy-MM-dd',
    time: 'h:mm a',
  },
} as const;
