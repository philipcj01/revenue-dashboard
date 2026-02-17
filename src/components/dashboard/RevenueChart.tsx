'use client';

import {
  ResponsiveContainer,
  ComposedChart,
  Area,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { MonthlyMetrics, CurrencyCode } from '@/lib/types';
import { formatCurrency } from '@/lib/formatters';
import { CHART_COLORS } from '@/lib/constants';
import GlassCard from '@/components/ui/GlassCard';
import ChartTooltip from './ChartTooltip';

interface RevenueChartProps {
  data: MonthlyMetrics[];
  currency: CurrencyCode;
}

export default function RevenueChart({ data, currency }: RevenueChartProps) {
  const fc = (v: number) => formatCurrency(v, currency);

  return (
    <GlassCard className="p-5" delay={0.3}>
      <h3 className="text-sm font-semibold text-white mb-4">MRR & ARR Projection</h3>
      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 10 }}>
            <defs>
              <linearGradient id="mrrGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={CHART_COLORS.mrr} stopOpacity={0.3} />
                <stop offset="95%" stopColor={CHART_COLORS.mrr} stopOpacity={0} />
              </linearGradient>
              <linearGradient id="arrGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={CHART_COLORS.arr} stopOpacity={0.2} />
                <stop offset="95%" stopColor={CHART_COLORS.arr} stopOpacity={0} />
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
              yAxisId="mrr"
              stroke="rgba(255,255,255,0.1)"
              tick={{ fill: '#94a3b8', fontSize: 11 }}
              tickFormatter={fc}
            />
            <YAxis
              yAxisId="arr"
              orientation="right"
              stroke="rgba(255,255,255,0.1)"
              tick={{ fill: '#94a3b8', fontSize: 11 }}
              tickFormatter={fc}
            />
            <Tooltip content={<ChartTooltip formatter={fc} />} />
            <Legend
              wrapperStyle={{ fontSize: 11, color: '#94a3b8' }}
            />
            <Area
              yAxisId="mrr"
              type="monotone"
              dataKey="mrr"
              name="MRR"
              stroke={CHART_COLORS.mrr}
              strokeWidth={2}
              fill="url(#mrrGradient)"
            />
            <Line
              yAxisId="arr"
              type="monotone"
              dataKey="arr"
              name="ARR"
              stroke={CHART_COLORS.arr}
              strokeWidth={2}
              dot={false}
              strokeDasharray="5 5"
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  );
}
