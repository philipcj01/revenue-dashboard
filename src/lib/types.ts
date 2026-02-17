export interface RevenueInputs {
  startingCustomers: number;
  pricePerUser: number;
  monthlyChurnRate: number;
  monthlyGrowthRate: number;
  expansionRate: number;
  contractionRate: number;
  cac: number;
  grossMargin: number;
  operatingExpenses: number;
  cashBalance: number;
  projectionMonths: number;
}

export interface MonthlyMetrics {
  month: number;
  label: string;
  customers: number;
  newCustomers: number;
  churnedCustomers: number;
  mrr: number;
  arr: number;
  mrrGrowthRate: number;
  revenueChurnRate: number;
  logoChurnRate: number;
  netRevenueRetention: number;
  expansionRevenue: number;
  contractionRevenue: number;
  arpu: number;
  ltv: number;
  ltvCacRatio: number;
  cacPaybackMonths: number;
  grossMarginPercent: number;
  grossProfit: number;
  operatingExpenses: number;
  netBurn: number;
  cashBalance: number;
  cashRunwayMonths: number;
  ruleOf40: number;
}

export type MetricStatus = 'green' | 'yellow' | 'red' | 'neutral';

export interface ThresholdConfig {
  mrrGrowthRate: { green: number; yellow: number };
  netRevenueRetention: { green: number; yellow: number };
  logoChurnRate: { green: number; yellow: number };
  revenueChurnRate: { green: number; yellow: number };
  ltvCacRatio: { green: number; yellow: number };
  cacPaybackMonths: { green: number; yellow: number };
  grossMargin: { green: number; yellow: number };
  ruleOf40: { green: number; yellow: number };
  cashRunway: { green: number; yellow: number };
}

export interface DashboardMetrics {
  currentMRR: number;
  currentARR: number;
  mrrGrowthRate: number;
  netRevenueRetention: number;
  logoChurnRate: number;
  revenueChurnRate: number;
  customerCount: number;
  netNewCustomers: number;
  arpu: number;
  arpuTrend: 'growing' | 'flat' | 'declining';
  ltvCacRatio: number;
  cacPaybackMonths: number;
  grossMargin: number;
  ruleOf40: number;
  cashRunwayMonths: number;
}

export type ScenarioName = 'conservative' | 'moderate' | 'aggressive';

export type ExportFormat = 'csv' | 'xlsx' | 'pdf';

export type CurrencyCode = 'USD' | 'EUR' | 'GBP' | 'DKK' | 'SEK' | 'NOK' | 'CHF' | 'JPY' | 'CAD' | 'AUD';

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  label: string;
  locale: string;
}
