import { NavLink } from "react-router-dom";
import { Activity, BarChart3, Bell, BrainCircuit, LayoutDashboard, Settings, Ticket, Users, UsersRound, Layers, X } from "lucide-react";
import { useState } from "react";

const links = [
  { to: "/", label: "Overview", icon: LayoutDashboard },
  { to: "/issues", label: "Issue management", icon: Ticket },
  { to: "/customers", label: "Customers", icon: Users },
  { to: "/team", label: "Team performance", icon: UsersRound },
  { to: "/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/insights", label: "Smart insights", icon: BrainCircuit }
];
export default function Sidebar() {
  const [open, setOpen] = useState(false);
  return <>
    <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X /> : <Layers />}</button>
    <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
      <div className="brand"><span className="brand-mark"><Activity size={21}/></span><span>NEXORA<small>BUSINESS INTELLIGENCE</small></span></div>
      <div className="nav-label">WORKSPACE</div>
      <nav>{links.map(({ to, label, icon: Icon }) => <NavLink key={to} to={to} end={to === "/"} onClick={() => setOpen(false)} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}><Icon size={18}/><span>{label}</span></NavLink>)}</nav>
      <div className="nav-label system-label">SYSTEM</div>
      <NavLink to="/settings" onClick={() => setOpen(false)} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}><Settings size={18}/><span>Settings</span></NavLink>
      <div className="sidebar-bottom"><div className="status-dot"/><div><strong>All systems operational</strong><small>Demo environment</small></div></div>
    </aside>
  </>;
}