'use client';

import { MetricStatus } from '@/lib/types';

const STATUS_COLORS: Record<MetricStatus, string> = {
  green: 'bg-[#34C759]',
  yellow: 'bg-[#FF9500]',
  red: 'bg-[#FF3B30]',
  neutral: 'bg-[#636366]',
};

const STATUS_GLOW: Record<MetricStatus, string> = {
  green: 'shadow-[0_0_8px_rgba(52,199,89,0.6)]',
  yellow: 'shadow-[0_0_8px_rgba(255,149,0,0.6)]',
  red: 'shadow-[0_0_8px_rgba(255,59,48,0.6)]',
  neutral: 'shadow-none',
};

interface StatusBadgeProps {
  status: MetricStatus;
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      className={`inline-block w-2.5 h-2.5 rounded-full ${STATUS_COLORS[status]} ${STATUS_GLOW[status]} transition-all duration-300`}
    />
  );
}
