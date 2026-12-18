import { Search, Users, Star } from "lucide-react";
import { useState } from "react";
import { useApp } from "../context/AppContext";
import DataTable from "../components/DataTable";
export default function Customers() {
  const { customers, issues } = useApp();
  const [query, setQuery] = useState("");
  const rows = customers.filter(c => `${c.name} ${c.email} ${c.company}`.toLowerCase().includes(query.toLowerCase())).map(c => ({ ...c, totalIssues: issues.filter(i => i.customerId === c.id).length }));
  const columns = [
    { key: "name", label: "CUSTOMER", render: r => <div className="customer-cell"><span className="avatar">{r.name.split(" ").map(x => x[0]).slice(0,2).join("")}</span><div><strong>{r.name}</strong><small>{r.email}</small></div></div> },
    { key: "company", label: "COMPANY" }, { key: "totalIssues", label: "TOTAL ISSUES" },
    { key: "satisfaction", label: "SATISFACTION", render: r => <span className="rating"><Star size={14} fill="currentColor"/> {r.satisfaction.toFixed(1)}</span> }
  ];
  return <div className="page-stack"><div className="page-heading"><div><div className="eyebrow">RELATIONSHIP MANAGEMENT</div><h1>Customers</h1><p>Understand customer activity and service history.</p></div><div className="page-icon"><Users/></div></div>
    <div className="toolbar"><label className="search-field"><Search size={17}/><input placeholder="Search customers..." value={query} onChange={e => setQuery(e.target.value)}/></label><span className="muted small-copy">{rows.length} customers</span></div>
    <section className="panel"><div className="panel-heading"><div><h3>Customer directory</h3><p>Customer profiles and satisfaction overview.</p></div></div><DataTable columns={columns} rows={rows}/></section>
  </div>;
}