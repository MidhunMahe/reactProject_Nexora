import { initialIssues } from "../data/mockData";

const KEY = "nexora_issues";
export function getIssues() {
  try {
    const saved = localStorage.getItem(KEY);
    return saved ? JSON.parse(saved) : initialIssues;
  } catch { return initialIssues; }
}
export function saveIssues(issues) {
  localStorage.setItem(KEY, JSON.stringify(issues));
}
export function createIssue(data, current) {
  const nextNumber = Math.max(1000, ...current.map(x => Number(x.id.split("-")[1]) || 1000)) + 1;
  return { ...data, id: `NX-${nextNumber}`, createdAt: new Date().toISOString().slice(0, 10) };
}