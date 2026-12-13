import { renderToStaticMarkup } from 'react-dom/server';
import logo from '@/assets/akonta-logo.png.asset.json';
import { cedi, totals, transactions, demoBusiness, profile, readinessChecks, readinessScore } from '@/data/demo';

export const docRef = 'AKT-LRR-2028-03-0142';
const issued = '1 April 2028';

export function LoanDocument({ logoSrc = logo.url }: { logoSrc?: string }) {
  const t = totals();
  const cats = [...new Set(transactions.map(x => x.category))].map(c => [c, transactions.filter(x => x.category === c).reduce((a, x) => a + x.amount, 0)] as const);
  const income = cats.filter(([, v]) => v > 0), costs = cats.filter(([, v]) => v < 0);
  return (
    <article className="loan-doc">
      <header className="ld-head">
        <img src={logoSrc} alt="Akonta logo" width={88} height={85} />
        <div><h1>Loan-Ready Financial Report</h1><p>Prepared from verified transaction records</p></div>
        <dl><div><dt>Reference</dt><dd>{docRef}</dd></div><div><dt>Issued</dt><dd>{issued}</dd></div><div><dt>Period</dt><dd>March 2028</dd></div></dl>
      </header>
      <p className="ld-sample">SAMPLE DOCUMENT · Akonta demo data · Akonta launches January 2028</p>

      <section><h2>1. Business details</h2><table><tbody>
        <tr><th>Business</th><td>{demoBusiness.name}</td><th>Owner</th><td>{profile.owner}</td></tr>
        <tr><th>Location</th><td>{demoBusiness.location}</td><th>Operating since</th><td>{profile.since}</td></tr>
        <tr><th>Mobile money</th><td>{profile.momo}</td><th>Bank</th><td>{profile.bank}</td></tr>
        <tr><th>Ghana Card</th><td>{profile.ghanaCard}</td><th>Tax ID (TIN)</th><td>{profile.tin}</td></tr>
      </tbody></table></section>

      <section><h2>2. Income statement · March 2028</h2><table className="ld-fin"><tbody>
        <tr className="ld-sub"><th colSpan={2}>Income</th></tr>
        {income.map(([c, v]) => <tr key={c}><td>{c}</td><td>{cedi(v)}</td></tr>)}
        <tr className="ld-total"><td>Total income</td><td>{cedi(t.income)}</td></tr>
        <tr className="ld-sub"><th colSpan={2}>Expenses</th></tr>
        {costs.map(([c, v]) => <tr key={c}><td>{c}</td><td>{cedi(v)}</td></tr>)}
        <tr className="ld-total"><td>Total expenses</td><td>{cedi(-t.expenses)}</td></tr>
        <tr className="ld-grand"><td>Net profit</td><td>{cedi(t.profit)}</td></tr>
      </tbody></table></section>

      <section><h2>3. Record verification · {readinessScore()}% complete</h2><table><tbody>
        {readinessChecks.map(c => <tr key={c.label}><td>{c.done ? '✓' : '○'}</td><td>{c.label}</td><td>{c.done ? 'Verified' : 'Outstanding'}</td></tr>)}
      </tbody></table></section>

      <section className="ld-sign">
        <div className="ld-seal" aria-label="Akonta verified seal"><span>AKONTA</span><b>VERIFIED</b><span>RECORDS</span></div>
        <div className="ld-sig">
          <p className="ld-script">Akonta Records Team</p>
          <hr />
          <p><b>Authorised signatory, Akonta</b></p>
          <p>Date: {issued} · Ref: {docRef}</p>
        </div>
        <p className="ld-statement">Akonta certifies that the figures above were compiled from the business's linked mobile money, bank and receipt records. Akonta verifies records; the loan decision rests with the lender.</p>
      </section>
      <footer className="ld-foot">Akonta · Makola Market, Accra · Sample document for demonstration only</footer>
    </article>
  );
}

export const docCss = `.loan-doc{font-family:Inter,Arial,sans-serif;color:#1A1A1A;background:#fff;max-width:780px;margin:0 auto;padding:36px 40px;font-size:13px;line-height:1.5}
.ld-head{display:grid;grid-template-columns:auto 1fr auto;gap:18px;align-items:center;border-bottom:3px solid #0F3D2E;padding-bottom:16px}
.ld-head h1{font-family:Fraunces,Georgia,serif;font-size:24px;color:#0F3D2E;margin:0}.ld-head p{margin:2px 0 0;color:#555}
.ld-head dl{margin:0;font-size:11.5px}.ld-head dl div{display:flex;gap:8px;justify-content:space-between}.ld-head dt{color:#666}.ld-head dd{margin:0;font-weight:600}
.ld-sample{background:#FAF6EE;border:1px dashed #E8A317;text-align:center;font-size:11px;letter-spacing:.06em;padding:6px;margin:14px 0}
.loan-doc h2{font-size:14px;color:#0F3D2E;text-transform:uppercase;letter-spacing:.04em;border-bottom:1px solid #ddd;padding-bottom:4px;margin:22px 0 8px}
.loan-doc table{width:100%;border-collapse:collapse}.loan-doc th,.loan-doc td{text-align:left;padding:6px 8px;border-bottom:1px solid #eee;vertical-align:top}
.loan-doc th{color:#555;font-weight:600;width:18%}.ld-fin td:last-child{text-align:right;font-variant-numeric:tabular-nums}
.ld-sub th{background:#FAF6EE;color:#0F3D2E}.ld-total td{font-weight:600;border-top:1px solid #bbb}.ld-grand td{font-weight:700;font-size:14px;border-top:2px solid #0F3D2E;border-bottom:3px double #0F3D2E}
.ld-sign{display:grid;grid-template-columns:auto 1fr;gap:24px;align-items:center;margin-top:28px;page-break-inside:avoid}
.ld-seal{width:112px;height:112px;border-radius:50%;border:3px double #0F3D2E;color:#0F3D2E;display:flex;flex-direction:column;align-items:center;justify-content:center;transform:rotate(-8deg);font-size:10px;letter-spacing:.12em}.ld-seal b{font-size:15px;color:#E8A317;letter-spacing:.06em}
.ld-script{font-family:'Brush Script MT','Segoe Script',cursive;font-size:30px;color:#0F3D2E;margin:0}.ld-sig hr{border:0;border-top:1px solid #1A1A1A;margin:2px 0 6px;max-width:300px}.ld-sig p{margin:0}
.ld-statement{grid-column:1/-1;font-size:12px;color:#444;margin:0}
.ld-foot{margin-top:24px;border-top:1px solid #ddd;padding-top:8px;font-size:11px;color:#777;text-align:center}
@media(max-width:600px){.loan-doc{padding:20px 16px}.ld-head{grid-template-columns:auto 1fr}.ld-head dl{grid-column:1/-1}.ld-sign{grid-template-columns:1fr}.loan-doc th{width:auto}}`;

export function loanDocumentHtml() {
  const body = renderToStaticMarkup(<LoanDocument logoSrc={window.location.origin + logo.url} />);
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Akonta Loan-Ready Report ${docRef}</title><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{margin:0;background:#f3f1ec}${docCss}@media print{body{background:#fff}}</style></head><body>${body}</body></html>`;
}
