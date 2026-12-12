import { createFileRoute } from '@tanstack/react-router';
import { Download } from 'lucide-react';
import { AppShell, download } from '@/components/akonta/app-shell';
import { cedi, invoices, demoBusiness } from '@/data/demo';
type Inv = typeof invoices[number];
const text=(i:Inv)=>`${demoBusiness.name}\nINVOICE ${i.no}\nDate: ${i.date}\nBill to: ${i.customer}\nAmount: ${cedi(i.amount)}\nStatus: ${i.status}\n\nSample invoice from the Akonta demo. Not a real E-VAT invoice.`;
export const Route = createFileRoute('/_authenticated/invoices')({ head:()=>({meta:[{title:'Invoices | Akonta demo'}]}), component: ()=><AppShell title="Invoices"><p className="app-sub">Create invoices, check them against GRA E-VAT and send them by WhatsApp or SMS.</p><div className="app-card">{invoices.map(i=><div className="app-row" key={i.no}><span>{i.no} · {i.customer}<small>{i.date} · {i.status}</small></span><b>{cedi(i.amount)}</b><button className="icon-btn" aria-label={`Download ${i.no}`} onClick={()=>download(`${i.no}-sample.txt`,text(i),'text/plain')}><Download size={16}/></button></div>)}</div></AppShell> });
