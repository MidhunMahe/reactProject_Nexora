import { useMemo } from "react";
import { Activity, CheckCircle2, Clock3, Ticket, ArrowUpRight, Plus, AlertTriangle } from "lucide-react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, BarChart, Bar } from "recharts";
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import StatCard from "../components/StatCard";
import ChartCard from "../components/ChartCard";
import DataTable from "../components/DataTable";
import { monthlyData } from "../data/mockData";
import { getAnalytics } from "../services/analyticsService";
import { generateInsights } from "../services/insightService";

const statusClass = value => `status-badge ${value.toLowerCase().replaceAll(" ", "-")}`;
export default function Dashboard() {
  const { issues, customers, team } = useApp();
  const metrics = useMemo(() => getAnalytics(issues), [issues]);
  const insights = useMemo(() => generateInsights(issues), [issues]);
  const recent = [...issues].slice(-5).reverse();
  const columns = [
    { key: "id", label: "REFERENCE" }, { key: "customer", label: "CUSTOMER" },
    { key: "subject", label: "SUBJECT" }, { key: "priority", label: "PRIORITY", render: r => <span className={statusClass(r.priority)}>{r.priority}</span> },
    { key: "status", label: "STATUS", render: r => <span className={statusClass(r.status)}>{r.status}</span> }
  ];
  return <div className="page-stack">
    <div className="page-heading"><div><div className="eyebrow">TUESDAY, DECEMBER 16, 2026</div><h1>Business overview</h1><p>Here’s what’s happening across your operations today.</p></div><Link className="primary-button" to="/issues"><Plus size={17}/> Create issue</Link></div>
    <div className="stats-grid">
      <StatCard title="Total issues" value={metrics.total} change="+12.8%" note="vs last month" icon={Ticket} tone="purple"/>
      <StatCard title="Open issues" value={metrics.open} change="-4.2%" note="vs last month" icon={Clock3} tone="blue"/>
      <StatCard title="Resolved issues" value={metrics.resolved} change="+8.4%" note="vs last month" icon={CheckCircle2} tone="green"/>
      <StatCard title="Resolution rate" value={`${metrics.resolutionRate}%`} change="+3.1%" note="vs last month" icon={Activity} tone="orange"/>
    </div>
    <div className="dashboard-grid">
      <ChartCard title="Issue volume" subtitle="Opened vs resolved over the last 6 months"><div className="chart-area"><ResponsiveContainer width="100%" height="100%"><AreaChart data={monthlyData}><defs><linearGradient id="openedFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#8b7cff" stopOpacity={0.3}/><stop offset="95%" stopColor="#8b7cff" stopOpacity={0}/></linearGradient></defs><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--line)"/><XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "var(--muted)", fontSize: 12 }}/><YAxis axisLine={false} tickLine={false} tick={{ fill: "var(--muted)", fontSize: 12 }}/><Tooltip contentStyle={{ background: "var(--panel)", border: "1px solid var(--line)", borderRadius: 12 }}/><Area type="monotone" dataKey="opened" stroke="#8b7cff" fill="url(#openedFill)" strokeWidth={2.5}/><Area type="monotone" dataKey="resolved" stroke="#36c6a0" fill="transparent" strokeWidth={2.5}/></AreaChart></ResponsiveContainer></div><div className="chart-legend"><span><i className="legend-purple"/> Opened</span><span><i className="legend-green"/> Resolved</span></div></ChartCard>
      <ChartCard title="Department workload" subtitle="Issues by department"><div className="chart-area"><ResponsiveContainer width="100%" height="100%"><BarChart data={metrics.byDepartment} layout="vertical" margin={{ left: 8, right: 12 }}><CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="var(--line)"/><XAxis type="number" hide/><YAxis type="category" dataKey="name" width={105} axisLine={false} tickLine={false} tick={{ fill: "var(--muted)", fontSize: 11 }}/><Tooltip contentStyle={{ background: "var(--panel)", border: "1px solid var(--line)", borderRadius: 12 }}/><Bar dataKey="value" fill="#8b7cff" radius={[0, 6, 6, 0]} barSize={13}/></BarChart></ResponsiveContainer></div></ChartCard>
    </div>
    <div className="bottom-grid">
      <section className="panel"><div className="panel-heading"><div><h3>Recent issues</h3><p>Latest customer support activity</p></div><Link to="/issues" className="text-link">View all <ArrowUpRight size={14}/></Link></div><DataTable columns={columns} rows={recent}/></section>
      <section className="panel insights-panel"><div className="panel-heading"><div><h3>Smart insights</h3><p>Signals that may need attention</p></div><span className="ai-tag">NEXORA INTELLIGENCE</span></div>
        {insights.slice(0, 3).map((item, i) => <div className="mini-insight" key={i}><span className={`insight-symbol ${item.type}`}>{item.type === "danger" || item.type === "warning" ? <AlertTriangle size={16}/> : <Activity size={16}/>}</span><div><strong>{item.title}</strong><p>{item.detail}</p></div></div>)}<Link to="/insights" className="text-link insight-link">Explore insights <ArrowUpRight size={14}/></Link>
      </section>
    </div>
    <div className="dashboard-footnote">{customers.length} customers · {team.length} team members · Demo data for presentation purposes</div>
  </div>;
}