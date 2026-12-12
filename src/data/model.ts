export const appraisal = [
  { label: 'Net present value', value: 'GHS 782,914', rule: 'NPV > 0' },
  { label: 'Internal rate of return', value: '38.9%', rule: 'Above the 28.7% WACC' },
  { label: 'Profitability index', value: '1.68', rule: 'PI > 1.00' },
  { label: 'Discounted payback', value: '4.50 years', rule: 'Within the 5-year exit horizon' },
];
export const scenarios = [
  { name: 'Base case', npv: 782914, irr: '38.9%', pi: '1.68', payback: '4.50 yrs', cash: 286192, decision: 'Accept' },
  { name: 'Subscribers 20% below plan', npv: -631129, irr: '19.7%', pi: '0.45', payback: 'Beyond 2032', cash: -238560, decision: 'Reject' },
  { name: 'Subscribers 20% above plan', npv: 2187751, irr: '55.6%', pi: '2.90', payback: '3.89 yrs', cash: 736601, decision: 'Accept' },
  { name: 'Prices 10% lower', npv: -36042, irr: '28.2%', pi: '0.97', payback: 'Beyond 2032', cash: 27293, decision: 'Reject' },
  { name: 'Staff costs 20% higher', npv: 18823, irr: '28.9%', pi: '1.02', payback: '4.99 yrs', cash: -250513, decision: 'Accept' },
  { name: 'Cloud hosting costs 50% higher', npv: 308356, irr: '32.8%', pi: '1.27', payback: '4.78 yrs', cash: 145603, decision: 'Accept' },
  { name: 'WACC 5 points higher', npv: 357597, irr: '38.9%', pi: '1.31', payback: '4.72 yrs', cash: 286192, decision: 'Accept' },
  { name: 'Combined downside (subscribers −20%, prices −10%, WACC +5 points)', npv: -1472989, irr: '9.2%', pi: '(0.28)', payback: 'Beyond 2032', cash: -819181, decision: 'Reject' },
];
export function money(value: number) { return value < 0 ? `GHS (${Math.abs(value).toLocaleString('en-US')})` : `GHS ${value.toLocaleString('en-US')}`; }
export function getScenario(name?: string) { return scenarios.find(s => s.name === name) ?? scenarios[0]!; }
export const financeSections = [
 ['dashboard','Dashboard'], ['funding','Start-up & Funding'], ['revenue','Customers & Revenue'], ['costs','Costs'], ['assets','Assets & Tax'], ['statements','Statements'], ['appraisal','Appraisal'], ['sensitivity','Sensitivity'], ['unit-economics','Unit Economics & Ratios'], ['assumptions','Assumptions'], ['model','The Model'], ['sources','Sources'],
] as const;
