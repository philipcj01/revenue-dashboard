import { CurrencyCode } from './types';
import { CURRENCIES } from './constants';

export function formatCurrency(value: number, currencyCode: CurrencyCode = 'USD'): string {
  const { symbol } = CURRENCIES[currencyCode];
  if (Math.abs(value) >= 1_000_000_000) {
    return `${symbol}${(value / 1_000_000_000).toFixed(1)}B`;
  }
  if (Math.abs(value) >= 1_000_000) {
    return `${symbol}${(value / 1_000_000).toFixed(1)}M`;
  }
  if (Math.abs(value) >= 1_000) {
    return `${symbol}${(value / 1_000).toFixed(1)}K`;
  }
  return `${symbol}${value.toFixed(0)}`;
}

export function formatCurrencyFull(value: number, currencyCode: CurrencyCode = 'USD'): string {
  const { locale } = CURRENCIES[currencyCode];
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currencyCode,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatPercent(value: number, decimals = 1): string {
  return `${value.toFixed(decimals)}%`;
}

export function formatNumber(value: number): string {
  if (Math.abs(value) >= 1_000_000) {
    return `${(value / 1_000_000).toFixed(1)}M`;
  }
  if (Math.abs(value) >= 1_000) {
    return `${(value / 1_000).toFixed(1)}K`;
  }
  return value.toFixed(0);
}

export function formatRatio(value: number): string {
  return `${value.toFixed(1)}:1`;
}

export function formatMonths(value: number): string {
  if (value === Infinity || value > 999) return '∞';
  return `${value.toFixed(0)}mo`;
}
