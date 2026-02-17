import { RevenueInputs, ThresholdConfig, ScenarioName, CurrencyCode, CurrencyConfig } from './types';

export const DEFAULT_INPUTS: RevenueInputs = {
  startingCustomers: 100,
  pricePerUser: 50,
  monthlyChurnRate: 3,
  monthlyGrowthRate: 8,
  expansionRate: 2,
  contractionRate: 0.5,
  cac: 500,
  grossMargin: 75,
  operatingExpenses: 50000,
  cashBalance: 1000000,
  projectionMonths: 24,
};

export const DEFAULT_THRESHOLDS: ThresholdConfig = {
  mrrGrowthRate: { green: 7, yellow: 2 },
  netRevenueRetention: { green: 100, yellow: 90 },
  logoChurnRate: { green: 2, yellow: 3 },
  revenueChurnRate: { green: 1, yellow: 3 },
  ltvCacRatio: { green: 3, yellow: 2 },
  cacPaybackMonths: { green: 12, yellow: 18 },
  grossMargin: { green: 75, yellow: 60 },
  ruleOf40: { green: 31, yellow: 15 },
  cashRunway: { green: 18, yellow: 12 },
};

export const SCENARIOS: Record<ScenarioName, Partial<RevenueInputs>> = {
  conservative: {
    monthlyGrowthRate: 4,
    monthlyChurnRate: 5,
    expansionRate: 1,
    contractionRate: 1,
  },
  moderate: {
    monthlyGrowthRate: 8,
    monthlyChurnRate: 3,
    expansionRate: 2,
    contractionRate: 0.5,
  },
  aggressive: {
    monthlyGrowthRate: 15,
    monthlyChurnRate: 2,
    expansionRate: 4,
    contractionRate: 0.3,
  },
};

export const INPUT_RANGES = {
  startingCustomers: { min: 1, max: 100000, step: 1 },
  pricePerUser: { min: 1, max: 10000, step: 1 },
  monthlyChurnRate: { min: 0, max: 20, step: 0.1 },
  monthlyGrowthRate: { min: 0, max: 50, step: 0.1 },
  expansionRate: { min: 0, max: 20, step: 0.1 },
  contractionRate: { min: 0, max: 10, step: 0.1 },
  cac: { min: 0, max: 50000, step: 10 },
  grossMargin: { min: 0, max: 100, step: 1 },
  operatingExpenses: { min: 0, max: 10000000, step: 1000 },
  cashBalance: { min: 0, max: 100000000, step: 10000 },
  projectionMonths: { min: 1, max: 60, step: 1 },
} as const;

export const CURRENCIES: Record<CurrencyCode, CurrencyConfig> = {
  USD: { code: 'USD', symbol: '$', label: 'USD ($)', locale: 'en-US' },
  EUR: { code: 'EUR', symbol: '€', label: 'EUR (€)', locale: 'de-DE' },
  GBP: { code: 'GBP', symbol: '£', label: 'GBP (£)', locale: 'en-GB' },
  DKK: { code: 'DKK', symbol: 'kr', label: 'DKK (kr)', locale: 'da-DK' },
  SEK: { code: 'SEK', symbol: 'kr', label: 'SEK (kr)', locale: 'sv-SE' },
  NOK: { code: 'NOK', symbol: 'kr', label: 'NOK (kr)', locale: 'nb-NO' },
  CHF: { code: 'CHF', symbol: 'Fr', label: 'CHF (Fr)', locale: 'de-CH' },
  JPY: { code: 'JPY', symbol: '¥', label: 'JPY (¥)', locale: 'ja-JP' },
  CAD: { code: 'CAD', symbol: 'C$', label: 'CAD (C$)', locale: 'en-CA' },
  AUD: { code: 'AUD', symbol: 'A$', label: 'AUD (A$)', locale: 'en-AU' },
};

export const CHART_COLORS = {
  mrr: '#007AFF',
  arr: '#5856D6',
  newCustomers: '#34C759',
  churnedCustomers: '#FF3B30',
  growth: '#FF9500',
  expansion: '#30D158',
  contraction: '#FF6961',
  netRetention: '#007AFF',
  cashBalance: '#34C759',
};
