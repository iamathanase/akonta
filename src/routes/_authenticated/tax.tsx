import { createFileRoute } from '@tanstack/react-router';
import { AppShell } from '@/components/akonta/app-shell';
import { cedi, taxItems } from '@/data/demo';
export const Route = createFileRoute('/_authenticated/tax')({ head:()=>({meta:[{title:'Tax | Akonta demo'}]}), component: ()=><AppShell title="Tax this month"><p className="app-sub">Akonta works out what you owe and reminds you before every deadline. Sample amounts only.</p><div className="app-card">{taxItems.map(t=><div className="app-row" key={t.name}><span>{t.name}<small>Due {t.due} · {t.status}</small></span><b>{cedi(t.amount)}</b></div>)}</div></AppShell> });
