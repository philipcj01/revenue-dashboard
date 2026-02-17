'use client';

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { MonthlyMetrics } from '@/lib/types';
import { formatPercent } from '@/lib/formatters';
import GlassCard from '@/components/ui/GlassCard';
import ChartTooltip from './ChartTooltip';

interface ChurnChartProps {
  data: MonthlyMetrics[];
}

export default function ChurnChart({ data }: ChurnChartProps) {
  return (
    <GlassCard className="p-5" delay={0.4}>
      <h3 className="text-sm font-semibold text-white mb-4">Net Revenue Retention</h3>
      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 10 }}>
            <defs>
              <linearGradient id="nrrGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#007AFF" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#007AFF" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis
              dataKey="label"
              stroke="rgba(255,255,255,0.1)"
              tick={{ fill: '#94a3b8', fontSize: 11 }}
              interval="preserveStartEnd"
            />
            <YAxis
              stroke="rgba(255,255,255,0.1)"
              tick={{ fill: '#94a3b8', fontSize: 11 }}
              tickFormatter={(v) => formatPercent(v, 0)}
              domain={['dataMin - 5', 'dataMax + 5']}
            />
            <Tooltip content={<ChartTooltip formatter={(v) => formatPercent(v)} />} />
            <Legend wrapperStyle={{ fontSize: 11, color: '#94a3b8' }} />
            <Area
              type="monotone"
              dataKey="netRevenueRetention"
              name="Net Revenue Retention"
              stroke="#007AFF"
              strokeWidth={2}
              fill="url(#nrrGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  );
}
