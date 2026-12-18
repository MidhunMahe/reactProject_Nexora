export function generateInsights(issues) {
  const pending = issues.filter(x => x.status !== "Resolved");
  const critical = pending.filter(x => x.priority === "Critical");
  const overdue = pending.filter(x => x.dueAt && new Date(`${x.dueAt}T23:59:59`) < new Date());
  const counts = pending.reduce((acc, x) => {
    acc[x.department] = (acc[x.department] || 0) + 1;
    return acc;
  }, {});
  const busiest = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
  const insights = [];
  if (critical.length) insights.push({ type: "danger", title: `${critical.length} critical issue${critical.length > 1 ? "s" : ""} need attention`, detail: "Prioritize these cases and confirm ownership with the assigned team." });
  if (overdue.length) insights.push({ type: "warning", title: `${overdue.length} issue${overdue.length > 1 ? "s are" : " is"} past the target date`, detail: "Review overdue records and update customers with the next action." });
  if (busiest) insights.push({ type: "info", title: `${busiest[0]} has the highest pending workload`, detail: `${busiest[1]} unresolved item(s) are currently assigned to this department.` });
  if (!insights.length) insights.push({ type: "success", title: "Operations are looking clear", detail: "No critical or overdue issues were found in the current demo data." });
  return insights;
}