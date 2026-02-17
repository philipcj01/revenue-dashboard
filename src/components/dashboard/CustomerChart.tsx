'use client';

import {
  ResponsiveContainer,
  ComposedChart,
  Area,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { MonthlyMetrics } from '@/lib/types';
import { formatNumber } from '@/lib/formatters';
import { CHART_COLORS } from '@/lib/constants';
import GlassCard from '@/components/ui/GlassCard';
import ChartTooltip from './ChartTooltip';

interface CustomerChartProps {
  data: MonthlyMetrics[];
}

export default function CustomerChart({ data }: CustomerChartProps) {
  return (
    <GlassCard className="p-5" delay={0.6}>
      <h3 className="text-sm font-semibold text-white mb-4">Customer Growth</h3>
      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 10 }}>
            <defs>
              <linearGradient id="custGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#007AFF" stopOpacity={0.2} />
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
              yAxisId="total"
              stroke="rgba(255,255,255,0.1)"
              tick={{ fill: '#94a3b8', fontSize: 11 }}
              tickFormatter={(v) => formatNumber(v)}
            />
            <YAxis
              yAxisId="delta"
              orientation="right"
              stroke="rgba(255,255,255,0.1)"
              tick={{ fill: '#94a3b8', fontSize: 11 }}
            />
            <Tooltip content={<ChartTooltip formatter={(v) => formatNumber(v)} />} />
            <Legend wrapperStyle={{ fontSize: 11, color: '#94a3b8' }} />
            <Area
              yAxisId="total"
              type="monotone"
              dataKey="customers"
              name="Total Customers"
              stroke="#007AFF"
              strokeWidth={2}
              fill="url(#custGradient)"
            />
            <Bar
              yAxisId="delta"
              dataKey="newCustomers"
              name="New"
              fill={CHART_COLORS.newCustomers}
              fillOpacity={0.7}
              radius={[2, 2, 0, 0]}
            />
            <Bar
              yAxisId="delta"
              dataKey="churnedCustomers"
              name="Churned"
              fill={CHART_COLORS.churnedCustomers}
              fillOpacity={0.7}
              radius={[2, 2, 0, 0]}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  );
}
