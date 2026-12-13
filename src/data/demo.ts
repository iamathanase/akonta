// Sample data for the illustrative demo business. Not forecasts and not real customers.
export const demoBusiness = { name: 'Ama’s Provisions (sample)', location: 'Makola Market, Accra', plan: 'Growth' };
export type Txn = { date: string; desc: string; source: 'Mobile money' | 'Bank' | 'Cash receipt'; category: string; amount: number };
export const transactions: Txn[] = [
  { date: '2028-03-28', desc: 'Sale – rice and oil', source: 'Mobile money', category: 'Sales', amount: 420 },
  { date: '2028-03-27', desc: 'Supplier – Kofi Wholesale', source: 'Bank', category: 'Stock', amount: -1850 },
  { date: '2028-03-26', desc: 'Sale – sugar, milk', source: 'Mobile money', category: 'Sales', amount: 265 },
  { date: '2028-03-25', desc: 'Stall rent – March', source: 'Mobile money', category: 'Rent', amount: -600 },
  { date: '2028-03-24', desc: 'Sale – bulk order, school', source: 'Bank', category: 'Sales', amount: 2300 },
  { date: '2028-03-22', desc: 'Transport – trotro', source: 'Cash receipt', category: 'Transport', amount: -45 },
  { date: '2028-03-20', desc: 'Sale – provisions', source: 'Mobile money', category: 'Sales', amount: 515 },
  { date: '2028-03-18', desc: 'Shop assistant wage', source: 'Mobile money', category: 'Wages', amount: -900 },
  { date: '2028-03-15', desc: 'Sale – tinned goods', source: 'Mobile money', category: 'Sales', amount: 780 },
  { date: '2028-03-12', desc: 'Electricity – ECG', source: 'Mobile money', category: 'Utilities', amount: -120 },
  { date: '2028-03-08', desc: 'Sale – weekend market', source: 'Cash receipt', category: 'Sales', amount: 1340 },
  { date: '2028-03-03', desc: 'Sale – provisions', source: 'Mobile money', category: 'Sales', amount: 610 },
];
export const invoices = [
  { no: 'INV-0014', customer: 'Bright Future School', date: '2028-03-24', amount: 2300, status: 'Paid' },
  { no: 'INV-0015', customer: 'Osu Chop Bar', date: '2028-03-27', amount: 860, status: 'Sent' },
  { no: 'INV-0016', customer: 'Labone Pharmacy', date: '2028-03-29', amount: 1240, status: 'Draft' },
];
export const taxItems = [
  { name: 'SSNIT (1 employee)', due: '14 April 2028', amount: 162, status: 'Due soon' },
  { name: 'PAYE (1 employee)', due: '15 April 2028', amount: 38, status: 'Due soon' },
  { name: 'VAT', due: '—', amount: 0, status: 'Not registered (below threshold)' },
];
export const cedi = (n: number) => (n < 0 ? `(GHS ${Math.abs(n).toLocaleString('en-GH')})` : `GHS ${n.toLocaleString('en-GH')}`);
export function totals() { const income = transactions.filter(t => t.amount > 0).reduce((a, t) => a + t.amount, 0); const expenses = -transactions.filter(t => t.amount < 0).reduce((a, t) => a + t.amount, 0); return { income, expenses, profit: income - expenses }; }
export function toCsv(rows: Txn[]) { return ['Date,Description,Source,Category,Amount (GHS)', ...rows.map(r => [r.date, `"${r.desc}"`, r.source, r.category, r.amount].join(','))].join('\n'); }
export const profile = { owner: 'Ama Mensah (sample)', since: '2019', employees: 1, phone: '+233 24 000 0000 (sample)', momo: 'MTN Mobile Money', bank: 'Sample Bank – current account', tin: 'P00XXXXXXX (sample)', ghanaCard: 'Verified (sample)' };
export const readinessChecks = [
  { label: 'Three months of records kept', done: true, note: 'Every sale and expense is logged.' },
  { label: 'Mobile money and bank linked', done: true, note: 'Records match real statements.' },
  { label: 'Business is profitable this month', done: true, note: 'Money in is more than money out.' },
  { label: 'Invoices sent from Akonta', done: true, note: 'Customers can confirm sales.' },
  { label: 'SSNIT and PAYE on schedule', done: true, note: 'Payments due in April are planned.' },
  { label: 'Tax ID (TIN) added to profile', done: false, note: 'Add your TIN to finish your file.' },
];
export function readinessScore(checks = readinessChecks) { return checks.length ? Math.round((checks.filter(c => c.done).length / checks.length) * 100) : 0; }
