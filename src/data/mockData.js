export const initialIssues = [
  { id: "NX-1001", customerId: "CUS-101", customer: "Arun Kumar", subject: "Payment failure at checkout", category: "Billing", department: "Finance", priority: "High", status: "In Progress", assignedTo: "Priya Sharma", createdAt: "2026-12-15", dueAt: "2026-12-17" },
  { id: "NX-1002", customerId: "CUS-102", customer: "Meera Iyer", subject: "Unable to access account", category: "Technical", department: "Support", priority: "Critical", status: "Open", assignedTo: "Rahul Das", createdAt: "2026-12-14", dueAt: "2026-12-16" },
  { id: "NX-1003", customerId: "CUS-103", customer: "Vikram Rao", subject: "Request for invoice copy", category: "Billing", department: "Finance", priority: "Low", status: "Resolved", assignedTo: "Priya Sharma", createdAt: "2026-12-12", dueAt: "2026-12-14" },
  { id: "NX-1004", customerId: "CUS-104", customer: "Ananya Nair", subject: "Dashboard loading slowly", category: "Technical", department: "Engineering", priority: "Medium", status: "In Progress", assignedTo: "Karthik M", createdAt: "2026-12-13", dueAt: "2026-12-18" },
  { id: "NX-1005", customerId: "CUS-105", customer: "Sanjay Kumar", subject: "Change subscription plan", category: "Account", department: "Customer Success", priority: "Medium", status: "Open", assignedTo: "Rahul Das", createdAt: "2026-12-16", dueAt: "2026-12-19" },
  { id: "NX-1006", customerId: "CUS-101", customer: "Arun Kumar", subject: "Refund status update", category: "Billing", department: "Finance", priority: "High", status: "Open", assignedTo: "Priya Sharma", createdAt: "2026-12-16", dueAt: "2026-12-17" }
];

export const initialCustomers = [
  { id: "CUS-101", name: "Arun Kumar", email: "arun@example.com", company: "Tech Solutions", totalIssues: 2, satisfaction: 4.8 },
  { id: "CUS-102", name: "Meera Iyer", email: "meera@example.com", company: "Bright Labs", totalIssues: 1, satisfaction: 4.2 },
  { id: "CUS-103", name: "Vikram Rao", email: "vikram@example.com", company: "Northstar", totalIssues: 1, satisfaction: 4.6 },
  { id: "CUS-104", name: "Ananya Nair", email: "ananya@example.com", company: "Pixel Works", totalIssues: 1, satisfaction: 4.4 },
  { id: "CUS-105", name: "Sanjay Kumar", email: "sanjay@example.com", company: "Aster Systems", totalIssues: 1, satisfaction: 4.1 }
];

export const initialTeam = [
  { id: "EMP-01", name: "Priya Sharma", role: "Support Lead", department: "Finance", assigned: 2, resolved: 34, status: "Available" },
  { id: "EMP-02", name: "Rahul Das", role: "Support Specialist", department: "Support", assigned: 2, resolved: 28, status: "Busy" },
  { id: "EMP-03", name: "Karthik M", role: "Technical Analyst", department: "Engineering", assigned: 1, resolved: 41, status: "Available" },
  { id: "EMP-04", name: "Divya S", role: "Customer Success", department: "Customer Success", assigned: 0, resolved: 25, status: "Available" }
];

export const monthlyData = [
  { month: "Jul", opened: 24, resolved: 18 }, { month: "Aug", opened: 32, resolved: 26 },
  { month: "Sep", opened: 28, resolved: 25 }, { month: "Oct", opened: 39, resolved: 32 },
  { month: "Nov", opened: 35, resolved: 31 }, { month: "Dec", opened: 42, resolved: 36 }
];

export const departmentData = [
  { name: "Support", value: 34 }, { name: "Finance", value: 26 },
  { name: "Engineering", value: 22 }, { name: "Customer Success", value: 18 }
];