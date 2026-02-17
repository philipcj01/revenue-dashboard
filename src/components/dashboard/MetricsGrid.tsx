'use client';

import { DashboardMetrics, MetricStatus, CurrencyCode } from '@/lib/types';
import { formatCurrency, formatPercent, formatNumber, formatRatio, formatMonths } from '@/lib/formatters';
import MetricCard from './MetricCard';

interface MetricsGridProps {
  metrics: DashboardMetrics;
  getStatus: (metric: string, value: number) => MetricStatus;
  currency: CurrencyCode;
}

export default function MetricsGrid({ metrics, getStatus, currency }: MetricsGridProps) {
  const fc = (v: number) => formatCurrency(v, currency);

  const cards = [
    {
      title: 'MRR',
      value: metrics.currentMRR,
      formatter: fc,
      status: 'neutral' as MetricStatus,
      trend: undefined,
    },
    {
      title: 'ARR',
      value: metrics.currentARR,
      formatter: fc,
      status: 'neutral' as MetricStatus,
      trend: undefined,
    },
    {
      title: 'MRR Growth',
      value: metrics.mrrGrowthRate,
      formatter: (v: number) => formatPercent(v),
      status: getStatus('mrrGrowthRate', metrics.mrrGrowthRate),
      trend: metrics.mrrGrowthRate > 0 ? 'up' as const : metrics.mrrGrowthRate < 0 ? 'down' as const : 'flat' as const,
    },
    {
      title: 'Net Revenue Retention',
      value: metrics.netRevenueRetention,
      formatter: (v: number) => formatPercent(v),
      status: getStatus('netRevenueRetention', metrics.netRevenueRetention),
      trend: metrics.netRevenueRetention > 100 ? 'up' as const : 'down' as const,
    },
    {
      title: 'Logo Churn',
      value: metrics.logoChurnRate,
      formatter: (v: number) => formatPercent(v),
      status: getStatus('logoChurnRate', metrics.logoChurnRate),
      trend: undefined,
    },
    {
      title: 'Revenue Churn',
      value: metrics.revenueChurnRate,
      formatter: (v: number) => formatPercent(v),
      status: getStatus('revenueChurnRate', metrics.revenueChurnRate),
      trend: undefined,
    },
    {
      title: 'Customers',
      value: metrics.customerCount,
      formatter: formatNumber,
      status: 'neutral' as MetricStatus,
      subtitle: `${metrics.netNewCustomers >= 0 ? '+' : ''}${metrics.netNewCustomers} net new`,
    },
    {
      title: 'ARPU',
      value: metrics.arpu,
      formatter: fc,
      status: metrics.arpuTrend === 'growing' ? 'green' as MetricStatus : metrics.arpuTrend === 'declining' ? 'red' as MetricStatus : 'yellow' as MetricStatus,
      trend: metrics.arpuTrend === 'growing' ? 'up' as const : metrics.arpuTrend === 'declining' ? 'down' as const : 'flat' as const,
    },
    {
      title: 'LTV:CAC',
      value: metrics.ltvCacRatio,
      formatter: formatRatio,
      status: getStatus('ltvCacRatio', metrics.ltvCacRatio),
      trend: metrics.ltvCacRatio > 3 ? 'up' as const : metrics.ltvCacRatio < 2 ? 'down' as const : 'flat' as const,
    },
    {
      title: 'CAC Payback',
      value: metrics.cacPaybackMonths,
      formatter: formatMonths,
      status: getStatus('cacPaybackMonths', metrics.cacPaybackMonths),
      trend: metrics.cacPaybackMonths < 12 ? 'up' as const : metrics.cacPaybackMonths > 18 ? 'down' as const : 'flat' as const,
    },
    {
      title: 'Gross Margin',
      value: metrics.grossMargin,
      formatter: (v: number) => formatPercent(v, 0),
      status: getStatus('grossMargin', metrics.grossMargin),
      trend: undefined,
    },
    {
      title: 'Rule of 40',
      value: metrics.ruleOf40,
      formatter: (v: number) => v.toFixed(0),
      status: getStatus('ruleOf40', metrics.ruleOf40),
      trend: metrics.ruleOf40 > 40 ? 'up' as const : metrics.ruleOf40 < 15 ? 'down' as const : 'flat' as const,
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3">
      {cards.map((card, i) => (
        <MetricCard
          key={card.title}
          {...card}
          delay={i * 0.05}
        />
      ))}
    </div>
  );
}
