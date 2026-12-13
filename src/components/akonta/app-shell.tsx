import { Link, useNavigate } from '@tanstack/react-router';
import { useQueryClient } from '@tanstack/react-query';
import type { ReactNode } from 'react';
import { LayoutDashboard, ArrowLeftRight, FileText, Calculator, FileCheck2, LogOut, UserRound } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { demoBusiness } from '@/data/demo';
const links = [['/dashboard','Dashboard',LayoutDashboard],['/transactions','Transactions',ArrowLeftRight],['/invoices','Invoices',FileText],['/tax','Tax',Calculator],['/reports','Reports',FileCheck2],['/profile','Profile',UserRound]] as const;
export function AppShell({title,children}:{title:string;children:ReactNode}){const nav=useNavigate();const qc=useQueryClient();
 async function signOut(){await qc.cancelQueries();qc.clear();await supabase.auth.signOut();nav({to:'/auth',replace:true});}
 return <div className="app-shell container"><aside className="app-side"><div className="app-biz"><b>{demoBusiness.name}</b><small>{demoBusiness.location} · {demoBusiness.plan} plan</small></div><nav aria-label="Demo app">{links.map(([to,l,I])=><Link key={to} to={to} activeProps={{className:'active'}}><I size={18}/>{l}</Link>)}</nav><button onClick={signOut} className="app-signout"><LogOut size={16}/>Sign out</button></aside><main className="app-main"><div className="demo-banner">Demo · Illustrative screens with sample data. Akonta launches January 2028.</div><h1 className="app-title">{title}</h1>{children}</main><nav className="app-tabbar" aria-label="Demo app tabs">{links.map(([to,l,I])=><Link key={to} to={to} activeProps={{className:'active'}}><I size={20}/><span>{l}</span></Link>)}</nav></div>;}
export function download(name:string,content:string,type:string){const url=URL.createObjectURL(new Blob([content],{type}));const a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}
