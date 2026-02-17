'use client';

import { Minus, Plus } from 'lucide-react';

interface NumberInputProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
}

export default function NumberInput({
  label,
  value,
  min,
  max,
  step,
  onChange,
}: NumberInputProps) {
  const clamp = (v: number) => Math.min(max, Math.max(min, v));

  return (
    <div className="space-y-1.5">
      <label className="text-sm text-[#94a3b8]">{label}</label>
      <div className="flex items-center gap-2">
        <button
          onClick={() => onChange(clamp(value - step))}
          className="glass-input p-1.5 hover:bg-white/10 transition-colors rounded-lg"
        >
          <Minus size={14} className="text-[#94a3b8]" />
        </button>
        <input
          type="number"
          value={value}
          min={min}
          max={max}
          step={step}
          onChange={(e) => {
            const v = Number(e.target.value);
            if (!isNaN(v)) onChange(clamp(v));
          }}
          className="glass-input flex-1 px-3 py-1.5 text-sm text-white text-center focus:outline-none focus:border-[#007AFF] transition-colors"
        />
        <button
          onClick={() => onChange(clamp(value + step))}
          className="glass-input p-1.5 hover:bg-white/10 transition-colors rounded-lg"
        >
          <Plus size={14} className="text-[#94a3b8]" />
        </button>
      </div>
    </div>
  );
}
