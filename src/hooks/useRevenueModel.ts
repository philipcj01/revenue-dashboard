'use client';

import { useState, useMemo, useCallback } from 'react';
import { RevenueInputs, MonthlyMetrics, DashboardMetrics, ThresholdConfig, MetricStatus, ScenarioName, CurrencyCode } from '@/lib/types';
import { DEFAULT_INPUTS, DEFAULT_THRESHOLDS, SCENARIOS } from '@/lib/constants';
import { calculateMonthlyProjections, getDashboardMetrics, getMetricStatus } from '@/lib/calculations';

export function useRevenueModel() {
  const [inputs, setInputs] = useState<RevenueInputs>(DEFAULT_INPUTS);
  const [thresholds, setThresholds] = useState<ThresholdConfig>(DEFAULT_THRESHOLDS);
  const [currency, setCurrency] = useState<CurrencyCode>('USD');

  const projections = useMemo<MonthlyMetrics[]>(
    () => calculateMonthlyProjections(inputs),
    [inputs]
  );

  const dashboardMetrics = useMemo<DashboardMetrics>(
    () => getDashboardMetrics(projections),
    [projections]
  );

  const updateInput = useCallback(<K extends keyof RevenueInputs>(
    key: K,
    value: RevenueInputs[K]
  ) => {
    setInputs(prev => ({ ...prev, [key]: value }));
  }, []);

  const applyScenario = useCallback((scenario: ScenarioName) => {
    setInputs(prev => ({ ...prev, ...SCENARIOS[scenario] }));
  }, []);

  const resetInputs = useCallback(() => {
    setInputs(DEFAULT_INPUTS);
  }, []);

  const getStatus = useCallback((metric: string, value: number): MetricStatus => {
    return getMetricStatus(metric, value, thresholds);
  }, [thresholds]);

  return {
    inputs,
    thresholds,
    projections,
    dashboardMetrics,
    currency,
    setCurrency,
    updateInput,
    setThresholds,
    applyScenario,
    resetInputs,
    getStatus,
  };
}
