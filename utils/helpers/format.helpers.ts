/**
 * Format full name from first and last name
 */
export const formatFullName = (firstName: string, lastName: string): string => {
  return `${firstName} ${lastName}`;
};

/**
 * Get initials from name
 */
export const getInitials = (firstName: string, lastName?: string): string => {
  if (!lastName) {
    return firstName.charAt(0).toUpperCase();
  }
  return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
};

/**
 * Format phone number
 */
export const formatPhoneNumber = (phone: string): string => {
  // Remove all non-numeric characters
  const cleaned = phone.replace(/\D/g, '');

  // Format as +1-555-0123 or (555) 012-3456
  if (cleaned.length === 11 && cleaned.startsWith('1')) {
    return `+${cleaned.charAt(0)}-${cleaned.slice(1, 4)}-${cleaned.slice(4, 8)}-${cleaned.slice(8)}`;
  } else if (cleaned.length === 10) {
    return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
  }

  return phone; // Return original if format doesn't match
};

/**
 * Format currency
 */
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

/**
 * Capitalize first letter
 */
export const capitalizeFirst = (text: string): string => {
  if (!text) return '';
  return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
};

/**
 * Truncate text with ellipsis
 */
export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength)}...`;
};

/**
 * Format enum value to readable string
 */
export const formatEnumValue = (value: string): string => {
  return value
    .split('_')
    .map((word) => capitalizeFirst(word))
    .join(' ');
};

/**
 * Parse shift time to readable format
 */
export const formatShiftTime = (shiftTime: string): string => {
  // Already in format "8:00 AM - 4:00 PM"
  return shiftTime;
};

/**
 * Get short shift time (just hours)
 */
export const getShortShiftTime = (shiftTime: string): string => {
  const [start, end] = shiftTime.split(' - ');
  return `${start.replace(':00', '')} - ${end.replace(':00', '')}`;
};

/**
 * Format medical notes for display (truncate if too long)
 */
export const formatMedicalNotes = (notes?: string, maxLength: number = 100): string => {
  if (!notes) return 'No notes';
  return truncateText(notes, maxLength);
};

/**
 * Format blood group for display
 */
export const formatBloodGroup = (bloodGroup: string): string => {
  return bloodGroup; // Already formatted (e.g., "A+")
};

/**
 * Format experience years
 */
export const formatExperience = (years: number): string => {
  if (years === 1) return '1 year';
  return `${years} years`;
};

/**
 * Format count with plural
 */
export const formatCount = (count: number, singular: string, plural?: string): string => {
  if (count === 1) return `${count} ${singular}`;
  return `${count} ${plural || `${singular}s`}`;
};
