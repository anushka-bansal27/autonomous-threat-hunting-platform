import React from 'react';
import type { Status } from '@/types';

interface StatusBadgeProps {
  status: Status;
  className?: string;
}

export function StatusBadge({ status, className = '' }: StatusBadgeProps) {
  const getColors = () => {
    switch (status) {
      case 'OPEN':
      case 'FAILED':
        return 'border-[#FF414B] text-[#FF414B] bg-[#FF414B]/10';
      case 'INVESTIGATING':
      case 'RUNNING':
        return 'border-[#00D9E8] text-[#00D9E8] bg-[#00D9E8]/10';
      case 'CONTAINED':
        return 'border-[#FFB020] text-[#FFB020] bg-[#FFB020]/10';
      case 'CLOSED':
      case 'COMPLETED':
        return 'border-[#39F56A] text-[#39F56A] bg-[#39F56A]/10';
      default:
        return 'border-[#63717F] text-[#9AA8B5] bg-[#111820]';
    }
  };

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 border text-xs font-mono uppercase tracking-wider ${getColors()} ${className}`}
    >
      [{status}]
    </span>
  );
}
