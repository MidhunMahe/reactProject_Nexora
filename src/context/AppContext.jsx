import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { initialCustomers, initialTeam } from "../data/mockData";
import { createIssue, getIssues, saveIssues } from "../services/issueService";

const AppContext = createContext(null);
export function AppProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("nexora_user")) || null; } catch { return null; }
  });
  const [issues, setIssues] = useState(getIssues);
  const [customers] = useState(() => {
    try { return JSON.parse(localStorage.getItem("nexora_customers")) || initialCustomers; } catch { return initialCustomers; }
  });
  const [team] = useState(() => {
    try { return JSON.parse(localStorage.getItem("nexora_team")) || initialTeam; } catch { return initialTeam; }
  });
  const [theme, setTheme] = useState(() => localStorage.getItem("nexora_theme") || "dark");
  const [notifications, setNotifications] = useState(3);

  useEffect(() => { saveIssues(issues); }, [issues]);
  useEffect(() => { document.documentElement.dataset.theme = theme; localStorage.setItem("nexora_theme", theme); }, [theme]);
  useEffect(() => { localStorage.setItem("nexora_customers", JSON.stringify(customers)); }, [customers]);

  const login = (email) => {
    const nextUser = { name: "Alex Morgan", email };
    setUser(nextUser);
    localStorage.setItem("nexora_user", JSON.stringify(nextUser));
  };
  const logout = () => { setUser(null); localStorage.removeItem("nexora_user"); };
  const addIssue = data => setIssues(current => [...current, createIssue(data, current)]);
  const updateIssue = (id, updates) => setIssues(current => current.map(issue => issue.id === id ? { ...issue, ...updates } : issue));
  const deleteIssue = id => setIssues(current => current.filter(issue => issue.id !== id));
  const value = useMemo(() => ({ user, login, logout, issues, addIssue, updateIssue, deleteIssue, customers, team, theme, setTheme, notifications, setNotifications }), [user, issues, customers, team, theme, notifications]);
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used inside AppProvider");
  return context;
}