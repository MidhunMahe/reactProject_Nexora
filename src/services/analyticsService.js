export function getAnalytics(issues) {
  const total = issues.length;
  const resolved = issues.filter(x => x.status === "Resolved").length;
  const open = issues.filter(x => x.status !== "Resolved").length;
  const critical = issues.filter(x => x.priority === "Critical" && x.status !== "Resolved").length;
  const resolutionRate = total ? Math.round((resolved / total) * 100) : 0;
  const byDepartment = Object.entries(issues.reduce((acc, issue) => {
    acc[issue.department] = (acc[issue.department] || 0) + 1;
    return acc;
  }, {})).map(([name, value]) => ({ name, value }));
  return { total, resolved, open, critical, resolutionRate, byDepartment };
}