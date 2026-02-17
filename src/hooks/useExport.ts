'use client';

import { useCallback, RefObject } from 'react';
import { MonthlyMetrics, DashboardMetrics, ExportFormat, CurrencyCode } from '@/lib/types';
import { exportCSV, exportXLSX, exportPDF } from '@/components/export/exportUtils';

export function useExport(
  dashboardRef: RefObject<HTMLDivElement | null>,
  projections: MonthlyMetrics[],
  dashboardMetrics: DashboardMetrics,
  currency: CurrencyCode
) {
  const handleExport = useCallback(async (format: ExportFormat) => {
    switch (format) {
      case 'csv':
        exportCSV(projections, currency);
        break;
      case 'xlsx':
        exportXLSX(projections, dashboardMetrics, currency);
        break;
      case 'pdf':
        await exportPDF(dashboardRef, projections, dashboardMetrics, currency);
        break;
    }
  }, [dashboardRef, projections, dashboardMetrics, currency]);

  return { handleExport };
}
