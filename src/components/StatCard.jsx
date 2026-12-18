import { ArrowDownRight, ArrowUpRight } from "lucide-react";
export default function StatCard({ title, value, change, note, icon: Icon, tone = "purple" }) {
  const positive = !String(change).startsWith("-");
  return <article className="stat-card">
    <div className="stat-top"><span>{title}</span><span className={`stat-icon ${tone}`}><Icon size={19}/></span></div>
    <div className="stat-value">{value}</div>
    <div className="stat-foot"><span className={positive ? "trend-up" : "trend-down"}>{positive ? <ArrowUpRight size={14}/> : <ArrowDownRight size={14}/>} {change}</span><span>{note}</span></div>
  </article>;
}