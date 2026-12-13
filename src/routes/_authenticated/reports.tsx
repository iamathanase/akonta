import { createFileRoute } from '@tanstack/react-router';
import { Download, Printer } from 'lucide-react';
import { AppShell, download } from '@/components/akonta/app-shell';
import { transactions, toCsv } from '@/data/demo';
import { LoanDocument, docCss, docRef, loanDocumentHtml } from '@/components/akonta/loan-document';
export const Route = createFileRoute('/_authenticated/reports')({ head:()=>({meta:[{title:'Reports | Akonta demo'}]}), component: Reports });
function Reports(){
 return <AppShell title="Loan-ready report"><p className="app-sub">A signed, structured report from your verified records, ready to hand to a lender.</p><div className="app-actions"><button className="button" onClick={()=>window.print()}><Printer size={16}/>Print / save as PDF</button><button className="button button-outline" onClick={()=>download(`akonta-loan-ready-report-${docRef}.html`,loanDocumentHtml(),'text/html')}><Download size={16}/>Download signed report</button><button className="button button-outline" onClick={()=>download('akonta-transactions-sample.csv',toCsv(transactions),'text/csv')}><Download size={16}/>Download CSV</button></div><style>{docCss}</style><div className="loan-doc-wrap"><LoanDocument/></div></AppShell>;}
