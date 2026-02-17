import { MonthlyMetrics, DashboardMetrics, CurrencyCode } from '@/lib/types';
import { formatCurrencyFull, formatPercent } from '@/lib/formatters';
import { RefObject } from 'react';

export function exportCSV(projections: MonthlyMetrics[], currency: CurrencyCode) {
  const headers = [
    'Month', 'Customers', 'New Customers', 'Churned Customers',
    `MRR (${currency})`, `ARR (${currency})`, 'MRR Growth %', 'Net Revenue Retention %',
    `ARPU (${currency})`, `LTV (${currency})`, 'LTV:CAC', 'CAC Payback (mo)',
    `Gross Profit (${currency})`, `Net Burn (${currency})`, `Cash Balance (${currency})`, 'Cash Runway (mo)',
    'Rule of 40',
  ];

  const rows = projections.map((m) => [
    m.label,
    m.customers,
    m.newCustomers,
    m.churnedCustomers,
    m.mrr.toFixed(2),
    m.arr.toFixed(2),
    m.mrrGrowthRate.toFixed(2),
    m.netRevenueRetention.toFixed(2),
    m.arpu.toFixed(2),
    m.ltv.toFixed(2),
    m.ltvCacRatio.toFixed(2),
    m.cacPaybackMonths === Infinity ? 'N/A' : m.cacPaybackMonths.toFixed(1),
    m.grossProfit.toFixed(2),
    m.netBurn.toFixed(2),
    m.cashBalance.toFixed(2),
    m.cashRunwayMonths === Infinity ? 'N/A' : m.cashRunwayMonths.toFixed(1),
    m.ruleOf40.toFixed(1),
  ]);

  const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
  downloadFile(csv, 'revenue-projections.csv', 'text/csv');
}

export async function exportXLSX(projections: MonthlyMetrics[], metrics: DashboardMetrics, currency: CurrencyCode) {
  const XLSX = await import('xlsx');
  const wb = XLSX.utils.book_new();
  const fc = (v: number) => formatCurrencyFull(v, currency);

  // Summary sheet
  const summaryData = [
    [`Revenue Dashboard Summary (${currency})`],
    [],
    ['Metric', 'Value'],
    ['Current MRR', fc(metrics.currentMRR)],
    ['Current ARR', fc(metrics.currentARR)],
    ['MRR Growth Rate', formatPercent(metrics.mrrGrowthRate)],
    ['Net Revenue Retention', formatPercent(metrics.netRevenueRetention)],
    ['Logo Churn Rate', formatPercent(metrics.logoChurnRate)],
    ['Revenue Churn Rate', formatPercent(metrics.revenueChurnRate)],
    ['Customer Count', metrics.customerCount.toString()],
    ['ARPU', fc(metrics.arpu)],
    ['LTV:CAC Ratio', `${metrics.ltvCacRatio.toFixed(1)}:1`],
    ['CAC Payback', metrics.cacPaybackMonths === Infinity ? 'N/A' : `${metrics.cacPaybackMonths.toFixed(0)} months`],
    ['Gross Margin', formatPercent(metrics.grossMargin)],
    ['Rule of 40', metrics.ruleOf40.toFixed(1)],
    ['Cash Runway', metrics.cashRunwayMonths === Infinity ? 'Profitable' : `${metrics.cashRunwayMonths.toFixed(0)} months`],
  ];
  const ws1 = XLSX.utils.aoa_to_sheet(summaryData);
  ws1['!cols'] = [{ wch: 22 }, { wch: 18 }];
  XLSX.utils.book_append_sheet(wb, ws1, 'Summary');

  // Monthly Detail sheet
  const detailHeaders = [
    'Month', 'Customers', 'New', 'Churned', 'MRR', 'ARR',
    'Growth %', 'NRR %', 'ARPU', 'LTV', 'LTV:CAC',
    'Gross Profit', 'Net Burn', 'Cash Balance', 'Rule of 40',
  ];
  const detailRows = projections.map((m) => [
    m.label, m.customers, m.newCustomers, m.churnedCustomers,
    Math.round(m.mrr), Math.round(m.arr),
    Number(m.mrrGrowthRate.toFixed(2)), Number(m.netRevenueRetention.toFixed(2)),
    Number(m.arpu.toFixed(2)), Math.round(m.ltv),
    Number(m.ltvCacRatio.toFixed(2)),
    Math.round(m.grossProfit), Math.round(m.netBurn),
    Math.round(m.cashBalance), Number(m.ruleOf40.toFixed(1)),
  ]);
  const ws2 = XLSX.utils.aoa_to_sheet([detailHeaders, ...detailRows]);
  ws2['!cols'] = detailHeaders.map(() => ({ wch: 14 }));
  XLSX.utils.book_append_sheet(wb, ws2, 'Monthly Detail');

  // MRR & ARR focus
  const mrrHeaders = ['Month', 'MRR', 'ARR', 'MRR Growth %', 'Expansion Revenue', 'Contraction Revenue'];
  const mrrRows = projections.map((m) => [
    m.label, Math.round(m.mrr), Math.round(m.arr),
    Number(m.mrrGrowthRate.toFixed(2)),
    Math.round(m.expansionRevenue), Math.round(m.contractionRevenue),
  ]);
  const ws3 = XLSX.utils.aoa_to_sheet([mrrHeaders, ...mrrRows]);
  ws3['!cols'] = mrrHeaders.map(() => ({ wch: 18 }));
  XLSX.utils.book_append_sheet(wb, ws3, 'MRR & ARR');

  const buffer = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
  downloadFile(
    new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }),
    'revenue-projections.xlsx'
  );
}

export async function exportPDF(
  dashboardRef: RefObject<HTMLDivElement | null>,
  projections: MonthlyMetrics[],
  metrics: DashboardMetrics,
  currency: CurrencyCode
) {
  const [{ default: jsPDF }, { default: html2canvas }, autoTableModule] = await Promise.all([
    import('jspdf'),
    import('html2canvas'),
    import('jspdf-autotable'),
  ]);

  const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
  const fc = (v: number) => formatCurrencyFull(v, currency);

  // Page 1: Dashboard screenshot
  if (dashboardRef.current) {
    try {
      const canvas = await html2canvas(dashboardRef.current, {
        backgroundColor: '#0a0a1a',
        scale: 2,
        useCORS: true,
        logging: false,
      });
      const imgData = canvas.toDataURL('image/png');
      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();
      const imgRatio = canvas.width / canvas.height;
      const pageRatio = pageWidth / pageHeight;

      let imgW: number, imgH: number;
      if (imgRatio > pageRatio) {
        imgW = pageWidth - 20;
        imgH = imgW / imgRatio;
      } else {
        imgH = pageHeight - 20;
        imgW = imgH * imgRatio;
      }

      doc.addImage(imgData, 'PNG', 10, 10, imgW, imgH);
    } catch {
      doc.setFontSize(14);
      doc.text('Revenue Dashboard', 10, 20);
    }
  }

  // Page 2: Summary table
  doc.addPage();
  doc.setFontSize(16);
  doc.setTextColor(255, 255, 255);
  doc.text(`Executive Summary (${currency})`, 14, 20);

  const autoTable = (autoTableModule as { default: typeof import('jspdf-autotable').default }).default || autoTableModule;
  if (typeof autoTable === 'function') {
    autoTable(doc, {
      startY: 30,
      head: [['Metric', 'Value']],
      body: [
        ['Current MRR', fc(metrics.currentMRR)],
        ['Current ARR', fc(metrics.currentARR)],
        ['MRR Growth Rate', formatPercent(metrics.mrrGrowthRate)],
        ['Net Revenue Retention', formatPercent(metrics.netRevenueRetention)],
        ['Customer Count', metrics.customerCount.toString()],
        ['ARPU', fc(metrics.arpu)],
        ['LTV:CAC Ratio', `${metrics.ltvCacRatio.toFixed(1)}:1`],
        ['Gross Margin', formatPercent(metrics.grossMargin)],
        ['Rule of 40', metrics.ruleOf40.toFixed(1)],
      ],
      theme: 'grid',
      styles: { fillColor: [15, 15, 30], textColor: [200, 200, 220], fontSize: 10 },
      headStyles: { fillColor: [0, 122, 255], textColor: [255, 255, 255] },
    });
  }

  // Page 3: Monthly detail
  doc.addPage();
  doc.setFontSize(16);
  doc.text('Monthly Projections', 14, 20);

  if (typeof autoTable === 'function') {
    autoTable(doc, {
      startY: 30,
      head: [['Month', 'Customers', 'MRR', 'ARR', 'Growth %', 'NRR %', 'Cash Balance']],
      body: projections.map((m) => [
        m.label,
        m.customers.toString(),
        fc(m.mrr),
        fc(m.arr),
        formatPercent(m.mrrGrowthRate),
        formatPercent(m.netRevenueRetention),
        fc(m.cashBalance),
      ]),
      theme: 'grid',
      styles: { fillColor: [15, 15, 30], textColor: [200, 200, 220], fontSize: 8, cellPadding: 2 },
      headStyles: { fillColor: [0, 122, 255], textColor: [255, 255, 255] },
    });
  }

  doc.save('revenue-dashboard.pdf');
}

function downloadFile(content: string | Blob, filename: string, mimeType?: string) {
  const blob = content instanceof Blob ? content : new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
