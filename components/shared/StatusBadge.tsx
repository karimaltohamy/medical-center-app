import React from 'react';
import { AppointmentStatus } from '@/types/enums/AppointmentStatus';
import { Badge } from '../ui/Badge';

interface StatusBadgeProps {
  status: AppointmentStatus;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const statusConfig = {
    [AppointmentStatus.SCHEDULED]: {
      variant: 'info' as const,
      label: 'Scheduled',
    },
    [AppointmentStatus.COMPLETED]: {
      variant: 'success' as const,
      label: 'Completed',
    },
    [AppointmentStatus.CANCELLED]: {
      variant: 'danger' as const,
      label: 'Cancelled',
    },
    [AppointmentStatus.NO_SHOW]: {
      variant: 'warning' as const,
      label: 'No Show',
    },
  };

  const config = statusConfig[status];

  return <Badge variant={config.variant}>{config.label}</Badge>;
}
