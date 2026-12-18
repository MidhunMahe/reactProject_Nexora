import { useMemo, useState } from "react";
import { Plus, Search, Download, Pencil, Trash2, Filter } from "lucide-react";
import { useApp } from "../context/AppContext";
import DataTable from "../components/DataTable";
import Modal from "../components/Modal";
import { downloadCSV } from "../utils/calculations";

const emptyForm = { customerId: "CUS-101", customer: "Arun Kumar", subject: "", category: "Technical", department: "Support", priority: "Medium", status: "Open", assignedTo: "Priya Sharma", dueAt: "" };
const badge = value => <span className={`status-badge ${value.toLowerCase().replaceAll(" ", "-")}`}>{value}</span>;
export default function Issues() {
  const { issues, addIssue, updateIssue, deleteIssue, team } = useApp();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const filtered = useMemo(() => issues.filter(x => (status === "All" || x.status === status) && `${x.id} ${x.customer} ${x.subject} ${x.department}`.toLowerCase().includes(query.toLowerCase())), [issues, status, query]);
  const openNew = () => { setEditing(null); setForm(emptyForm); setShowModal(true); };
  const openEdit = row => { setEditing(row.id); setForm({ ...row }); setShowModal(true); };
  const submit = e => { e.preventDefault(); editing ? updateIssue(editing, form) : addIssue(form); setShowModal(false); };
  const columns = [
    { key: "id", label: "REFERENCE" }, { key: "customer", label: "CUSTOMER" },
    { key: "subject", label: "SUBJECT" }, { key: "department", label: "DEPARTMENT" },
    { key: "priority", label: "PRIORITY", render: r => badge(r.priority) },
    { key: "status", label: "STATUS", render: r => <select className="inline-select" value={r.status} onChange={e => updateIssue(r.id, { status: e.target.value })}><option>Open</option><option>In Progress</option><option>Resolved</option></select> },
    { key: "actions", label: "ACTIONS", render: r => <div className="row-actions"><button className="icon-button small" onClick={() => openEdit(r)} title="Edit"><Pencil size={15}/></button><button className="icon-button small danger-hover" onClick={() => { if (window.confirm(`Delete ${r.id}?`)) deleteIssue(r.id); }} title="Delete"><Trash2 size={15}/></button></div> }
  ];
  return <div className="page-stack"><div className="page-heading"><div><div className="eyebrow">CUSTOMER OPERATIONS</div><h1>Issue management</h1><p>Track, assign and resolve customer issues in one place.</p></div><button className="primary-button" onClick={openNew}><Plus size={17}/> New issue</button></div>
    <div className="toolbar"><label className="search-field"><Search size={17}/><input placeholder="Search issues, customers..." value={query} onChange={e => setQuery(e.target.value)}/></label><div className="filter-control"><Filter size={16}/><select value={status} onChange={e => setStatus(e.target.value)}><option>All</option><option>Open</option><option>In Progress</option><option>Resolved</option></select></div><button className="secondary-button" onClick={() => downloadCSV(filtered, "nexora-issues.csv")}><Download size={16}/> Export CSV</button></div>
    <section className="panel"><div className="panel-heading"><div><h3>All issues <span className="count-pill">{filtered.length}</span></h3><p>Manage current customer requests and escalations.</p></div></div><DataTable columns={columns} rows={filtered}/></section>
    {showModal && <Modal title={editing ? "Edit issue" : "Create new issue"} onClose={() => setShowModal(false)}><form className="form-stack" onSubmit={submit}>
      <label>Customer name<input value={form.customer} onChange={e => setForm({ ...form, customer: e.target.value })} required/></label>
      <label>Issue subject<input value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} required placeholder="Describe the issue"/></label>
      <div className="form-grid"><label>Category<select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}><option>Technical</option><option>Billing</option><option>Account</option><option>General</option></select></label><label>Department<select value={form.department} onChange={e => setForm({ ...form, department: e.target.value })}><option>Support</option><option>Finance</option><option>Engineering</option><option>Customer Success</option></select></label><label>Priority<select value={form.priority} onChange={e => setForm({ ...form, priority: e.target.value })}><option>Low</option><option>Medium</option><option>High</option><option>Critical</option></select></label><label>Assigned to<select value={form.assignedTo} onChange={e => setForm({ ...form, assignedTo: e.target.value })}>{team.map(person => <option key={person.id}>{person.name}</option>)}</select></label></div>
      <label>Target date<input type="date" value={form.dueAt} onChange={e => setForm({ ...form, dueAt: e.target.value })}/></label>
      <div className="modal-actions"><button type="button" className="secondary-button" onClick={() => setShowModal(false)}>Cancel</button><button className="primary-button">{editing ? "Save changes" : "Create issue"}</button></div>
    </form></Modal>}
  </div>;
}