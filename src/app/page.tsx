'use client';

import { useState, useRef } from 'react';
import { useRevenueModel } from '@/hooks/useRevenueModel';
import { useExport } from '@/hooks/useExport';
import InputPanel from '@/components/controls/InputPanel';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import MetricsGrid from '@/components/dashboard/MetricsGrid';
import RevenueChart from '@/components/dashboard/RevenueChart';
import ChurnChart from '@/components/dashboard/ChurnChart';
import GrowthChart from '@/components/dashboard/GrowthChart';
import CustomerChart from '@/components/dashboard/CustomerChart';

export default function Home() {
  const [isPanelOpen, setIsPanelOpen] = useState(true);
  const dashboardRef = useRef<HTMLDivElement>(null);

  const {
    inputs,
    projections,
    dashboardMetrics,
    currency,
    setCurrency,
    updateInput,
    applyScenario,
    resetInputs,
    getStatus,
  } = useRevenueModel();

  const { handleExport } = useExport(dashboardRef, projections, dashboardMetrics, currency);

  return (
    <div className="flex h-screen overflow-hidden dot-grid relative z-10">
      <InputPanel
        inputs={inputs}
        isOpen={isPanelOpen}
        currency={currency}
        onCurrencyChange={setCurrency}
        onUpdateInput={updateInput}
        onApplyScenario={applyScenario}
        onReset={resetInputs}
      />

      <main className="flex-1 overflow-y-auto p-6">
        <div ref={dashboardRef}>
          <DashboardHeader
            isPanelOpen={isPanelOpen}
            onTogglePanel={() => setIsPanelOpen(!isPanelOpen)}
            onExport={handleExport}
          />

          <MetricsGrid metrics={dashboardMetrics} getStatus={getStatus} currency={currency} />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
            <RevenueChart data={projections} currency={currency} />
            <CustomerChart data={projections} />
            <GrowthChart data={projections} />
            <ChurnChart data={projections} />
          </div>
        </div>
      </main>
    </div>
  );
}
