'use client';

import { motion, AnimatePresence } from 'motion/react';
import { RotateCcw } from 'lucide-react';
import { RevenueInputs, ScenarioName, CurrencyCode } from '@/lib/types';
import { INPUT_RANGES, CURRENCIES } from '@/lib/constants';
import { formatCurrencyFull, formatPercent } from '@/lib/formatters';
import SliderInput from './SliderInput';
import NumberInput from './NumberInput';

interface InputPanelProps {
  inputs: RevenueInputs;
  isOpen: boolean;
  currency: CurrencyCode;
  onCurrencyChange: (currency: CurrencyCode) => void;
  onUpdateInput: <K extends keyof RevenueInputs>(key: K, value: RevenueInputs[K]) => void;
  onApplyScenario: (scenario: ScenarioName) => void;
  onReset: () => void;
}

const scenarios: { key: ScenarioName; label: string; color: string }[] = [
  { key: 'conservative', label: 'Conservative', color: 'bg-[#FF9500]' },
  { key: 'moderate', label: 'Moderate', color: 'bg-[#007AFF]' },
  { key: 'aggressive', label: 'Aggressive', color: 'bg-[#34C759]' },
];

const currencyOptions = Object.values(CURRENCIES);

export default function InputPanel({
  inputs,
  isOpen,
  currency,
  onCurrencyChange,
  onUpdateInput,
  onApplyScenario,
  onReset,
}: InputPanelProps) {
  const sym = CURRENCIES[currency].symbol;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.aside
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 340, opacity: 1 }}
          exit={{ width: 0, opacity: 0 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className="shrink-0 overflow-hidden"
        >
          <div className="w-[340px] h-full overflow-y-auto p-5 space-y-6 border-r border-white/5">
            {/* Currency */}
            <div>
              <h3 className="text-xs font-semibold text-[#94a3b8] uppercase tracking-wider mb-3">
                Currency
              </h3>
              <select
                value={currency}
                onChange={(e) => onCurrencyChange(e.target.value as CurrencyCode)}
                className="glass-input w-full px-3 py-2 text-sm text-white bg-transparent focus:outline-none focus:border-[#007AFF] transition-colors cursor-pointer"
              >
                {currencyOptions.map((c) => (
                  <option key={c.code} value={c.code} className="bg-[#1a1a2e] text-white">
                    {c.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Scenarios */}
            <div>
              <h3 className="text-xs font-semibold text-[#94a3b8] uppercase tracking-wider mb-3">
                Scenario Presets
              </h3>
              <div className="flex gap-2">
                {scenarios.map((s) => (
                  <button
                    key={s.key}
                    onClick={() => onApplyScenario(s.key)}
                    className="glass-input flex-1 px-3 py-2 text-xs font-medium text-white hover:bg-white/10 transition-all duration-200 flex items-center justify-center gap-1.5"
                  >
                    <span className={`w-2 h-2 rounded-full ${s.color}`} />
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Customer & Revenue */}
            <div>
              <h3 className="text-xs font-semibold text-[#94a3b8] uppercase tracking-wider mb-3">
                Customers & Revenue
              </h3>
              <div className="space-y-4">
                <NumberInput
                  label="Starting Customers"
                  value={inputs.startingCustomers}
                  {...INPUT_RANGES.startingCustomers}
                  onChange={(v) => onUpdateInput('startingCustomers', v)}
                />
                <SliderInput
                  label={`Price per User (${sym}/mo)`}
                  value={inputs.pricePerUser}
                  {...INPUT_RANGES.pricePerUser}
                  onChange={(v) => onUpdateInput('pricePerUser', v)}
                  formatValue={(v) => formatCurrencyFull(v, currency)}
                />
              </div>
            </div>

            {/* Growth & Churn */}
            <div>
              <h3 className="text-xs font-semibold text-[#94a3b8] uppercase tracking-wider mb-3">
                Growth & Churn
              </h3>
              <div className="space-y-4">
                <SliderInput
                  label="Monthly Growth Rate"
                  value={inputs.monthlyGrowthRate}
                  {...INPUT_RANGES.monthlyGrowthRate}
                  onChange={(v) => onUpdateInput('monthlyGrowthRate', v)}
                  formatValue={(v) => formatPercent(v)}
                />
                <SliderInput
                  label="Monthly Churn Rate"
                  value={inputs.monthlyChurnRate}
                  {...INPUT_RANGES.monthlyChurnRate}
                  onChange={(v) => onUpdateInput('monthlyChurnRate', v)}
                  formatValue={(v) => formatPercent(v)}
                />
                <SliderInput
                  label="Expansion Rate"
                  value={inputs.expansionRate}
                  {...INPUT_RANGES.expansionRate}
                  onChange={(v) => onUpdateInput('expansionRate', v)}
                  formatValue={(v) => formatPercent(v)}
                />
                <SliderInput
                  label="Contraction Rate"
                  value={inputs.contractionRate}
                  {...INPUT_RANGES.contractionRate}
                  onChange={(v) => onUpdateInput('contractionRate', v)}
                  formatValue={(v) => formatPercent(v)}
                />
              </div>
            </div>

            {/* Unit Economics */}
            <div>
              <h3 className="text-xs font-semibold text-[#94a3b8] uppercase tracking-wider mb-3">
                Unit Economics
              </h3>
              <div className="space-y-4">
                <SliderInput
                  label="CAC"
                  value={inputs.cac}
                  {...INPUT_RANGES.cac}
                  onChange={(v) => onUpdateInput('cac', v)}
                  formatValue={(v) => formatCurrencyFull(v, currency)}
                />
                <SliderInput
                  label="Gross Margin"
                  value={inputs.grossMargin}
                  {...INPUT_RANGES.grossMargin}
                  onChange={(v) => onUpdateInput('grossMargin', v)}
                  formatValue={(v) => formatPercent(v)}
                />
              </div>
            </div>

            {/* Financials */}
            <div>
              <h3 className="text-xs font-semibold text-[#94a3b8] uppercase tracking-wider mb-3">
                Financials
              </h3>
              <div className="space-y-4">
                <NumberInput
                  label={`Operating Expenses (${sym}/mo)`}
                  value={inputs.operatingExpenses}
                  {...INPUT_RANGES.operatingExpenses}
                  onChange={(v) => onUpdateInput('operatingExpenses', v)}
                />
                <NumberInput
                  label={`Cash Balance (${sym})`}
                  value={inputs.cashBalance}
                  {...INPUT_RANGES.cashBalance}
                  onChange={(v) => onUpdateInput('cashBalance', v)}
                />
              </div>
            </div>

            {/* Projection */}
            <div>
              <h3 className="text-xs font-semibold text-[#94a3b8] uppercase tracking-wider mb-3">
                Projection
              </h3>
              <SliderInput
                label="Projection Period"
                value={inputs.projectionMonths}
                {...INPUT_RANGES.projectionMonths}
                onChange={(v) => onUpdateInput('projectionMonths', v)}
                formatValue={(v) => `${v} months`}
              />
            </div>

            {/* Reset */}
            <button
              onClick={onReset}
              className="glass-input w-full px-4 py-2.5 text-sm text-[#94a3b8] hover:text-white hover:bg-white/10 transition-all duration-200 flex items-center justify-center gap-2"
            >
              <RotateCcw size={14} />
              Reset to Defaults
            </button>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
