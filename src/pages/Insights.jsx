import { AlertTriangle, BrainCircuit, CheckCircle2, Info, RefreshCw } from "lucide-react";
import { useApp } from "../context/AppContext";
import { generateInsights } from "../services/insightService";
const icons = { danger: AlertTriangle, warning: AlertTriangle, info: Info, success: CheckCircle2 };
export default function Insights() {
  const { issues } = useApp();
  const insights = generateInsights(issues);
  return <div className="page-stack"><div className="page-heading"><div><div className="eyebrow">DECISION SUPPORT</div><h1>Smart insights</h1><p>Rule-based observations generated from the current workspace data.</p></div><div className="page-icon"><BrainCircuit/></div></div>
    <div className="insight-banner"><div className="insight-banner-icon"><BrainCircuit size={24}/></div><div><strong>NEXORA Intelligence</strong><p>These observations are generated locally from issue priority, status, department and due dates. They are decision-support signals, not predictions.</p></div></div>
    <div className="insight-list">{insights.map((item, i) => { const Icon = icons[item.type] || Info; return <article className="panel insight-card" key={i}><span className={`insight-symbol ${item.type}`}><Icon size={20}/></span><div className="insight-content"><div className="insight-card-title"><h3>{item.title}</h3><span className={`status-badge ${item.type}`}>{item.type}</span></div><p>{item.detail}</p></div></article>; })}</div>
    <section className="panel methodology"><div className="panel-heading"><div><h3>How insights are generated</h3><p>Transparent rules used by this frontend prototype.</p></div><RefreshCw size={18}/></div><ul><li>Critical priority and unresolved status trigger an attention signal.</li><li>Past target dates on unresolved issues trigger an overdue signal.</li><li>The department with the largest pending workload is highlighted.</li></ul></section>
  </div>;
}