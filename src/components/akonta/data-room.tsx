import type { ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
import { numberFrom } from './charts';
export function FullTable({rows,title='Forecast table'}:{rows:string[][];title?:string}){const spark=rows[0]?.[0]==='Ratio';return <div className="table-scroll" tabIndex={0} aria-label={`${title}, horizontally scrollable`}><table className="financial-table"><caption>{title} · All 2027–2032 figures are forecasts · {rows[0]?.[0]==='GHS'?'Amounts in GHS':'Units as stated'}</caption><thead><tr>{rows[0]?.map((h,i)=><th key={i}>{h||'Forecast metric'}</th>)}{spark&&<th>Trend</th>}</tr></thead><tbody>{rows.slice(1).map((r,i)=><tr key={i} className={/^(total|net |cash at|after-tax incremental net|cumulative|gross profit|ebitda|profit \/|chargeable|balance)/i.test(r[0]??'')?'total-row':''}>{r.map((c,j)=>j===0?<th key={j}>{c}</th>:<td key={j} className={c.includes('(')?'negative':''}>{c}</td>)}{spark&&<td><Sparkline values={r.slice(1).map(numberFrom)}/></td>}</tr>)}</tbody></table></div>}
function Sparkline({values}:{values:number[]}){const min=Math.min(...values),max=Math.max(...values);return <svg width="76" height="24" role="img" aria-label="Forecast trend"><polyline points={values.map((v,i)=>`${i*17+3},${21-(v-min)/(max-min||1)*18}`).join(' ')} stroke="var(--primary)" strokeWidth="1.7" fill="none"/></svg>}
export function TableDisclosure({rows,title}:{rows:string[][];title:string}){return <details className="disclosure"><summary><span>View full table <small>{title}</small></span><ChevronDown size={18}/></summary><FullTable rows={rows} title={title}/></details>}
export function TextBlock({text}:{text:string}){
 let t=text.replace(/^[-] /,'').replace(/^(Intro|Note|Callout|Workings|Badge|Decision banner \(green\)|Expandable item detail \(Item – Qty × Unit cost – Tax class – Total\)):\s*/,'').replace(/^"|"$/g,'');
 if (/^Add a scenario|^Under the tiles|^Four large KPI|^Chart [12]:/.test(t))return null;
 if(text.startsWith('Expandable item detail'))return null;
 if(t.startsWith('Laptops for launch team'))return <details className="disclosure"><summary>View item-by-item start-up detail <ChevronDown size={18}/></summary><div className="text-facts item-detail">{t.split(' · ').map((s,i)=><p key={i}>{s}</p>)}</div></details>;
 if(/^(Cost of equity|Cost of debt|WACC =)/.test(t))return <div className="formula-card"><p>{t}</p></div>;
 if(/^\|/.test(t))return null;
 if(/^(Expandable tax computation|Key insights)/.test(t))return <h3 className="subsection-title">{t.replace(/^Expandable /,'')}</h3>;
 if(/^Integrity checks:/.test(t))t=t.replace(/^Integrity checks:\s*/, '');
 t=t.replace(/: show these as three formula cards/, '').replace(/: line chart.*$/, '').replace(/^D\) Callout /, 'D) ').replace(/:\s*(donut chart \+ table|stacked bar chart \(year-end\) \+ table|bar chart of gross new customers needed vs customers lost|stacked area or bar chart \+ table|stacked headcount chart \+ two tables|explainer card \+ table).*$/,'').replace(/: chart .*$/,'').replace(/: bar chart .*$/,'').replace(/: grouped table, with a sparkline per row/,'').replace(/\s*\(expandable\)$/,'').replace(/ \+ charts$/,'');
 if(/^[A-E]\)/.test(t))return <h3 className="subsection-title">{t.slice(3)}</h3>;
 if(t.startsWith('Choosing a scenario')||t.startsWith('Add a scenario'))return null;
 const url=t.match(/https:\/\/\S+/)?.[0];
 if(url)return <a className="source-link" href={url} target="_blank" rel="noreferrer">{t.replace(url,'').trim()} <span>↗</span></a>;
 if(t.includes(' · '))return <div className="text-facts">{t.split(' · ').map((s,i)=><p key={i}>{s}</p>)}</div>;
 return <p className={t.startsWith('A cautious base case')?'model-callout':'data-paragraph'}>{t}</p>;
}
export function DataSection({id,children}:{id:string;children:ReactNode}){return <section id={id} className="data-section">{children}</section>}
