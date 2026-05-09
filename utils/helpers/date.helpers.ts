import {
  format,
  parse,
  parseISO,
  isValid,
  isSameDay,
  isBefore,
  isAfter,
  addMinutes,
  addDays,
  differenceInYears,
  startOfDay,
  endOfDay,
} from 'date-fns';

/**
 * Format date for display
 */
export const formatDate = (date: Date | string, formatString: string = 'MMM dd, yyyy'): string => {
  try {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    if (!isValid(dateObj)) {
      return 'Invalid date';
    }
    return format(dateObj, formatString);
  } catch (error) {
    return 'Invalid date';
  }
};

/**
 * Format time for display
 */
export const formatTime = (time: string | Date): string => {
  try {
    if (typeof time === 'string') {
      // Already formatted time string
      return time;
    }
    return format(time, 'h:mm a');
  } catch (error) {
    return 'Invalid time';
  }
};

/**
 * Format date and time together
 */
export const formatDateTime = (date: Date | string, time?: string): string => {
  const dateStr = formatDate(date, 'MMM dd, yyyy');
  if (time) {
    return `${dateStr} at ${time}`;
  }
  return dateStr;
};

/**
 * Parse time string to Date object (for today)
 */
export const parseTime = (timeString: string): Date => {
  try {
    const today = new Date();
    const todayStr = format(today, 'yyyy-MM-dd');
    return parse(timeString, 'h:mm a', new Date(`${todayStr}T00:00:00`));
  } catch (error) {
    throw new Error('Invalid time string');
  }
};

/**
 * Generate time slots between start and end time
 */
export const generateTimeSlots = (
  startTime: string,
  endTime: string,
  intervalMinutes: number = 30
): string[] => {
  try {
    const slots: string[] = [];
    let current = parseTime(startTime);
    const end = parseTime(endTime);

    while (isBefore(current, end) || isSameDay(current, end)) {
      slots.push(formatTime(current));
      current = addMinutes(current, intervalMinutes);
    }

    return slots;
  } catch (error) {
    return [];
  }
};

/**
 * Calculate age from birth date
 */
export const calculateAge = (birthDate: Date | string): number => {
  try {
    const dateObj = typeof birthDate === 'string' ? parseISO(birthDate) : birthDate;
    if (!isValid(dateObj)) {
      return 0;
    }
    return differenceInYears(new Date(), dateObj);
  } catch (error) {
    return 0;
  }
};

/**
 * Check if date is in the past
 */
export const isPastDate = (date: Date | string): boolean => {
  try {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    return isBefore(dateObj, startOfDay(new Date()));
  } catch (error) {
    return false;
  }
};

/**
 * Check if date is in the future
 */
export const isFutureDate = (date: Date | string): boolean => {
  try {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    return isAfter(dateObj, endOfDay(new Date()));
  } catch (error) {
    return false;
  }
};

/**
 * Check if date is today
 */
export const isToday = (date: Date | string): boolean => {
  try {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    return isSameDay(dateObj, new Date());
  } catch (error) {
    return false;
  }
};

/**
 * Get relative date string (Today, Tomorrow, etc.)
 */
export const getRelativeDateString = (date: Date | string): string => {
  try {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    const today = startOfDay(new Date());
    const tomorrow = addDays(today, 1);

    if (isSameDay(dateObj, today)) {
      return 'Today';
    } else if (isSameDay(dateObj, tomorrow)) {
      return 'Tomorrow';
    } else {
      return formatDate(dateObj, 'MMM dd, yyyy');
    }
  } catch (error) {
    return 'Invalid date';
  }
};

/**
 * Format date for input fields (YYYY-MM-DD)
 */
export const formatDateForInput = (date: Date | string): string => {
  try {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    if (!isValid(dateObj)) {
      return '';
    }
    return format(dateObj, 'yyyy-MM-dd');
  } catch (error) {
    return '';
  }
};

/**
 * Parse input date string to Date object
 */
export const parseInputDate = (dateString: string): Date => {
  try {
    return parse(dateString, 'yyyy-MM-dd', new Date());
  } catch (error) {
    throw new Error('Invalid date format');
  }
};
