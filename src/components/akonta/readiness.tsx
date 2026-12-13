import { CheckCircle2, Circle } from 'lucide-react';
import { readinessChecks, readinessScore } from '@/data/demo';
export function ReadinessCard({ compact = false }: { compact?: boolean }) {
  const s = readinessScore();
  return <div className="app-card readiness-card"><div className="readiness-head"><div className="readiness-ring" style={{ ['--p' as string]: `${s}%` }}><strong>{s}%</strong></div><div><h2>Loan readiness</h2><p>{s >= 80 ? 'Strong file – ready to share with a lender.' : 'Keep going – a few steps left.'}</p><small>Sample score from your records. Lenders make their own decision.</small></div></div>
    {!compact && <ul className="readiness-list">{readinessChecks.map(c => <li key={c.label} className={c.done ? 'done' : ''}>{c.done ? <CheckCircle2 size={18} /> : <Circle size={18} />}<span>{c.label}<small>{c.note}</small></span></li>)}</ul>}</div>;
}
