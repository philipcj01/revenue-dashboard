'use client';

import { useState, useRef, useEffect } from 'react';
import { Download, FileText, FileSpreadsheet, FileDown } from 'lucide-react';
import { ExportFormat } from '@/lib/types';

interface ExportButtonProps {
  onExport: (format: ExportFormat) => void;
}

const options: { format: ExportFormat; label: string; icon: typeof Download }[] = [
  { format: 'pdf', label: 'Export PDF', icon: FileText },
  { format: 'xlsx', label: 'Export XLSX', icon: FileSpreadsheet },
  { format: 'csv', label: 'Export CSV', icon: FileDown },
];

export default function ExportButton({ onExport }: ExportButtonProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className="glass-input px-4 py-2 text-sm font-medium text-white hover:bg-white/10 transition-all duration-200 flex items-center gap-2 rounded-lg"
      >
        <Download size={15} />
        Export
      </button>
      {open && (
        <div className="absolute right-0 top-full mt-2 glass p-1 min-w-[160px] z-50">
          {options.map((opt) => {
            const Icon = opt.icon;
            return (
              <button
                key={opt.format}
                onClick={() => {
                  onExport(opt.format);
                  setOpen(false);
                }}
                className="w-full px-3 py-2 text-sm text-[#94a3b8] hover:text-white hover:bg-white/10 transition-colors rounded-lg flex items-center gap-2"
              >
                <Icon size={14} />
                {opt.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
