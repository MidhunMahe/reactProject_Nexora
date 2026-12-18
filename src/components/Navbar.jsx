import { Bell, ChevronDown, LogOut, Search, Sun, Moon } from "lucide-react";
import { useApp } from "../context/AppContext";
import { useNavigate } from "react-router-dom";
export default function Navbar() {
  const { user, logout, theme, setTheme, notifications } = useApp();
  const navigate = useNavigate();
  return <header className="topbar">
    <div className="breadcrumb"><span>Workspace</span><b>/</b><strong>Business overview</strong></div>
    <div className="top-actions">
      <label className="top-search"><Search size={16}/><input placeholder="Search workspace..." onKeyDown={e => { if (e.key === "Enter") navigate("/issues"); }}/><kbd>⌘ K</kbd></label>
      <button className="icon-button" title="Toggle theme" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>{theme === "dark" ? <Sun size={18}/> : <Moon size={18}/>}</button>
      <button className="icon-button notification-button" title="Notifications" onClick={() => navigate("/insights")}><Bell size={18}/>{notifications > 0 && <i/>}</button>
      <div className="user-menu"><div className="avatar">AM</div><div className="user-copy"><strong>{user?.name || "Alex Morgan"}</strong><small>Administrator</small></div><ChevronDown size={15}/><button className="logout-button" title="Log out" onClick={() => { logout(); navigate("/login"); }}><LogOut size={16}/></button></div>
    </div>
  </header>;
}