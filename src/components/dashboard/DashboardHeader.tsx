'use client';

import { motion } from 'motion/react';
import { PanelLeftOpen, PanelLeftClose } from 'lucide-react';
import { ExportFormat } from '@/lib/types';
import ExportButton from '@/components/export/ExportButton';

interface DashboardHeaderProps {
  isPanelOpen: boolean;
  onTogglePanel: () => void;
  onExport: (format: ExportFormat) => void;
}

export default function DashboardHeader({
  isPanelOpen,
  onTogglePanel,
  onExport,
}: DashboardHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="flex items-center justify-between mb-6"
    >
      <div className="flex items-center gap-3">
        <button
          onClick={onTogglePanel}
          className="glass-input p-2 hover:bg-white/10 transition-colors rounded-lg"
          title={isPanelOpen ? 'Close panel' : 'Open panel'}
        >
          {isPanelOpen ? (
            <PanelLeftClose size={18} className="text-[#94a3b8]" />
          ) : (
            <PanelLeftOpen size={18} className="text-[#94a3b8]" />
          )}
        </button>
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight">Revenue Dashboard</h1>
          <p className="text-xs text-[#64748b]">SaaS Metrics & Forecasting</p>
        </div>
      </div>
      <ExportButton onExport={onExport} />
    </motion.div>
  );
}
