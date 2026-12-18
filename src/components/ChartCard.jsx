export default function ChartCard({ title, subtitle, children, action }) {
  return <section className="panel chart-card"><div className="panel-heading"><div><h3>{title}</h3><p>{subtitle}</p></div>{action}</div>{children}</section>;
}