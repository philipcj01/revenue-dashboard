import { RevenueInputs, MonthlyMetrics, DashboardMetrics, ThresholdConfig, MetricStatus } from './types';

export function calculateMonthlyProjections(inputs: RevenueInputs): MonthlyMetrics[] {
  const months: MonthlyMetrics[] = [];
  let customers = inputs.startingCustomers;
  let mrr = customers * inputs.pricePerUser;
  let cash = inputs.cashBalance;
  let prevMrr = mrr;

  for (let i = 0; i <= inputs.projectionMonths; i++) {
    const churnRate = inputs.monthlyChurnRate / 100;
    const growthRate = inputs.monthlyGrowthRate / 100;
    const expansionRate = inputs.expansionRate / 100;
    const contractionRate = inputs.contractionRate / 100;

    if (i > 0) {
      const churnedCustomers = Math.round(customers * churnRate);
      const newCustomers = Math.round(customers * growthRate);
      customers = customers - churnedCustomers + newCustomers;
      if (customers < 0) customers = 0;

      const churnedRevenue = prevMrr * churnRate;
      const expansionRevenue = prevMrr * expansionRate;
      const contractionRevenue = prevMrr * contractionRate;
      const newRevenue = newCustomers * inputs.pricePerUser;

      mrr = prevMrr - churnedRevenue + expansionRevenue - contractionRevenue + newRevenue;
      if (mrr < 0) mrr = 0;
    }

    const churnedCustomers = Math.round(customers * (inputs.monthlyChurnRate / 100));
    const newCustomers = Math.round(customers * (inputs.monthlyGrowthRate / 100));
    const arpu = customers > 0 ? mrr / customers : 0;
    const avgLifespanMonths = inputs.monthlyChurnRate > 0 ? 1 / (inputs.monthlyChurnRate / 100) : Infinity;
    const ltv = arpu * avgLifespanMonths * (inputs.grossMargin / 100);
    const grossProfit = mrr * (inputs.grossMargin / 100);
    const netBurn = grossProfit - inputs.operatingExpenses;
    cash = i === 0 ? inputs.cashBalance : cash + netBurn;
    if (cash < 0) cash = 0;
    const cashRunwayMonths = netBurn >= 0 ? Infinity : Math.abs(cash / netBurn);

    const mrrGrowthRate = prevMrr > 0 && i > 0 ? ((mrr - prevMrr) / prevMrr) * 100 : 0;
    const netRevenueRetention = prevMrr > 0
      ? ((prevMrr + (prevMrr * (inputs.expansionRate / 100)) - (prevMrr * (inputs.contractionRate / 100)) - (prevMrr * (inputs.monthlyChurnRate / 100))) / prevMrr) * 100
      : 100;

    const annualGrowthRate = mrrGrowthRate * 12;
    const profitMargin = mrr > 0 ? (netBurn / mrr) * 100 : 0;
    const ruleOf40 = annualGrowthRate + profitMargin;

    const month: MonthlyMetrics = {
      month: i,
      label: i === 0 ? 'Now' : `M${i}`,
      customers,
      newCustomers: i === 0 ? 0 : newCustomers,
      churnedCustomers: i === 0 ? 0 : churnedCustomers,
      mrr,
      arr: mrr * 12,
      mrrGrowthRate,
      revenueChurnRate: inputs.monthlyChurnRate,
      logoChurnRate: inputs.monthlyChurnRate,
      netRevenueRetention,
      expansionRevenue: mrr * (inputs.expansionRate / 100),
      contractionRevenue: mrr * (inputs.contractionRate / 100),
      arpu,
      ltv,
      ltvCacRatio: inputs.cac > 0 ? ltv / inputs.cac : Infinity,
      cacPaybackMonths: arpu > 0 ? inputs.cac / (arpu * (inputs.grossMargin / 100)) : Infinity,
      grossMarginPercent: inputs.grossMargin,
      grossProfit,
      operatingExpenses: inputs.operatingExpenses,
      netBurn,
      cashBalance: cash,
      cashRunwayMonths,
      ruleOf40,
    };

    months.push(month);
    prevMrr = mrr;
  }

  return months;
}

export function getDashboardMetrics(projections: MonthlyMetrics[]): DashboardMetrics {
  const latest = projections[projections.length - 1];
  const previous = projections.length > 1 ? projections[projections.length - 2] : latest;
  const arpuTrend: 'growing' | 'flat' | 'declining' =
    latest.arpu > previous.arpu * 1.005 ? 'growing' :
    latest.arpu < previous.arpu * 0.995 ? 'declining' : 'flat';

  return {
    currentMRR: latest.mrr,
    currentARR: latest.arr,
    mrrGrowthRate: latest.mrrGrowthRate,
    netRevenueRetention: latest.netRevenueRetention,
    logoChurnRate: latest.logoChurnRate,
    revenueChurnRate: latest.revenueChurnRate,
    customerCount: latest.customers,
    netNewCustomers: latest.newCustomers - latest.churnedCustomers,
    arpu: latest.arpu,
    arpuTrend,
    ltvCacRatio: latest.ltvCacRatio,
    cacPaybackMonths: latest.cacPaybackMonths,
    grossMargin: latest.grossMarginPercent,
    ruleOf40: latest.ruleOf40,
    cashRunwayMonths: latest.cashRunwayMonths,
  };
}

export function getMetricStatus(
  metric: string,
  value: number,
  thresholds: ThresholdConfig
): MetricStatus {
  switch (metric) {
    case 'mrrGrowthRate':
      if (value > thresholds.mrrGrowthRate.green) return 'green';
      if (value >= thresholds.mrrGrowthRate.yellow) return 'yellow';
      return 'red';

    case 'netRevenueRetention':
      if (value > thresholds.netRevenueRetention.green) return 'green';
      if (value >= thresholds.netRevenueRetention.yellow) return 'yellow';
      return 'red';

    case 'logoChurnRate':
      if (value < thresholds.logoChurnRate.green) return 'green';
      if (value <= thresholds.logoChurnRate.yellow) return 'yellow';
      return 'red';

    case 'revenueChurnRate':
      if (value < thresholds.revenueChurnRate.green) return 'green';
      if (value <= thresholds.revenueChurnRate.yellow) return 'yellow';
      return 'red';

    case 'ltvCacRatio':
      if (value > thresholds.ltvCacRatio.green) return 'green';
      if (value >= thresholds.ltvCacRatio.yellow) return 'yellow';
      return 'red';

    case 'cacPaybackMonths':
      if (value < thresholds.cacPaybackMonths.green) return 'green';
      if (value <= thresholds.cacPaybackMonths.yellow) return 'yellow';
      return 'red';

    case 'grossMargin':
      if (value > thresholds.grossMargin.green) return 'green';
      if (value >= thresholds.grossMargin.yellow) return 'yellow';
      return 'red';

    case 'ruleOf40':
      if (value > thresholds.ruleOf40.green) return 'green';
      if (value >= thresholds.ruleOf40.yellow) return 'yellow';
      return 'red';

    case 'cashRunway':
      if (value > thresholds.cashRunway.green) return 'green';
      if (value >= thresholds.cashRunway.yellow) return 'yellow';
      return 'red';

    default:
      return 'neutral';
  }
}
