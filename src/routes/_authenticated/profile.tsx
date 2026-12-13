import { createFileRoute, Link } from '@tanstack/react-router';
import { AppShell } from '@/components/akonta/app-shell';
import { ReadinessCard } from '@/components/akonta/readiness';
import { demoBusiness, profile } from '@/data/demo';
import { useSessionUser } from '@/hooks/use-session';
export const Route = createFileRoute('/_authenticated/profile')({ head: () => ({ meta: [{ title: 'Business profile | Akonta demo' }] }), component: Profile });
function Profile() {
  const user = useSessionUser();
  const rows: [string, string][] = [['Business', demoBusiness.name], ['Location', demoBusiness.location], ['Owner', profile.owner], ['Trading since', profile.since], ['Employees', String(profile.employees)], ['Phone', profile.phone], ['Mobile money', profile.momo], ['Bank', profile.bank], ['Ghana Card', profile.ghanaCard], ['Tax ID (TIN)', 'Not added yet'], ['Akonta plan', `${demoBusiness.plan} · GHS 249 / month`]];
  return <AppShell title="Business profile"><div className="app-grid"><div className="app-card"><h2>Your account</h2><div className="app-row"><span>Signed in as<small>{user?.email}</small></span></div><h2 style={{ marginTop: 20 }}>Business details</h2>{rows.map(([k, v]) => <div className="app-row" key={k}><span>{k}</span><b>{v}</b></div>)}</div><div><ReadinessCard /><Link to="/reports" className="button app-cta">Get my loan-ready report</Link></div></div></AppShell>;
}
