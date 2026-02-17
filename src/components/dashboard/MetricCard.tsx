'use client';

import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { MetricStatus } from '@/lib/types';
import GlassCard from '@/components/ui/GlassCard';
import AnimatedNumber from '@/components/ui/AnimatedNumber';
import StatusBadge from '@/components/ui/StatusBadge';

interface MetricCardProps {
  title: string;
  value: number;
  formatter: (value: number) => string;
  status: MetricStatus;
  trend?: 'up' | 'down' | 'flat';
  subtitle?: string;
  delay?: number;
}

const TREND_ICONS = {
  up: TrendingUp,
  down: TrendingDown,
  flat: Minus,
};

const TREND_COLORS = {
  up: 'text-[#34C759]',
  down: 'text-[#FF3B30]',
  flat: 'text-[#94a3b8]',
};

export default function MetricCard({
  title,
  value,
  formatter,
  status,
  trend,
  subtitle,
  delay = 0,
}: MetricCardProps) {
  const TrendIcon = trend ? TREND_ICONS[trend] : null;

  return (
    <GlassCard className="p-4 relative overflow-hidden" delay={delay}>
      <div className="flex items-start justify-between mb-2">
        <span className="text-xs font-medium text-[#94a3b8] uppercase tracking-wider leading-tight">
          {title}
        </span>
        <StatusBadge status={status} />
      </div>
      <div className="flex items-end gap-2">
        <AnimatedNumber
          value={value}
          formatter={formatter}
          className="text-2xl font-bold text-white tracking-tight"
        />
        {TrendIcon && (
          <TrendIcon size={16} className={`mb-1 ${trend ? TREND_COLORS[trend] : ''}`} />
        )}
      </div>
      {subtitle && (
        <p className="text-xs text-[#64748b] mt-1">{subtitle}</p>
      )}
    </GlassCard>
  );
}
