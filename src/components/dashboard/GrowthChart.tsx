'use client';

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  Cell,
} from 'recharts';
import { MonthlyMetrics } from '@/lib/types';
import { formatPercent } from '@/lib/formatters';
import GlassCard from '@/components/ui/GlassCard';
import ChartTooltip from './ChartTooltip';

interface GrowthChartProps {
  data: MonthlyMetrics[];
}

function getGrowthColor(rate: number): string {
  if (rate > 7) return '#34C759';
  if (rate >= 2) return '#FF9500';
  return '#FF3B30';
}

export default function GrowthChart({ data }: GrowthChartProps) {
  const chartData = data.slice(1); // Skip month 0

  return (
    <GlassCard className="p-5" delay={0.5}>
      <h3 className="text-sm font-semibold text-white mb-4">MoM Growth Rate</h3>
      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 5, right: 20, bottom: 5, left: 10 }}>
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
            />
            <Tooltip content={<ChartTooltip formatter={(v) => formatPercent(v)} />} />
            <Legend wrapperStyle={{ fontSize: 11, color: '#94a3b8' }} />
            <Bar
              dataKey="mrrGrowthRate"
              name="MRR Growth %"
              radius={[4, 4, 0, 0]}
            >
              {chartData.map((entry, index) => (
                <Cell key={index} fill={getGrowthColor(entry.mrrGrowthRate)} fillOpacity={0.8} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  );
}
