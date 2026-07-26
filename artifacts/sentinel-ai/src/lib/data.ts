export type Severity = "Critical" | "High" | "Medium" | "Low";
export type Status = "Active" | "Investigating" | "Contained" | "Resolved";

export type Incident = {
  id: number;
  title: string;
  severity: Severity;
  status: Status;
  team: string;
  location: string;
  time: string;
  recommendation: string;
};

export const baseIncidents: Incident[] = [
  {
    id: 1,
    title: "Suspicious login spike",
    severity: "High",
    status: "Investigating",
    team: "Security Operations",
    location: "New York, NY",
    time: "8 min ago",
    recommendation: "Force password reset for affected accounts and block the source IP range."
  },
  {
    id: 2,
    title: "API latency above threshold",
    severity: "Medium",
    status: "Active",
    team: "Platform Engineering",
    location: "US-East-1",
    time: "16 min ago",
    recommendation: "Shift 20% of traffic to the backup region and review database load."
  },
  {
    id: 3,
    title: "Flood warning near warehouse",
    severity: "Medium",
    status: "Investigating",
    team: "Operations",
    location: "Newark, NJ",
    time: "29 min ago",
    recommendation: "Move priority inventory above ground level and reroute inbound deliveries."
  },
  {
    id: 4,
    title: "Phishing email reported",
    severity: "Low",
    status: "Contained",
    team: "Security Operations",
    location: "Remote Workforce",
    time: "42 min ago",
    recommendation: "Remove matching messages from mailboxes and send a targeted user advisory."
  }
];

export const scenarios = {
  ransomware: {
    label: "Ransomware Attack",
    incident: {
      id: 101,
      title: "Ransomware detected on finance network",
      severity: "Critical" as const,
      status: "Active" as const,
      team: "Incident Response",
      location: "New York HQ",
      time: "Just now",
      recommendation: "Isolate finance endpoints, disable compromised credentials, and activate recovery procedures."
    },
    health: 42,
    risk: "Critical"
  },
  phishing: {
    label: "Phishing Campaign",
    incident: {
      id: 102,
      title: "Coordinated phishing campaign detected",
      severity: "High" as const,
      status: "Investigating" as const,
      team: "Security Operations",
      location: "Company-wide",
      time: "Just now",
      recommendation: "Quarantine matching emails, revoke suspicious sessions, and notify targeted employees."
    },
    health: 68,
    risk: "High"
  },
  flooding: {
    label: "Flooding",
    incident: {
      id: 103,
      title: "Flash flooding affecting regional routes",
      severity: "High" as const,
      status: "Active" as const,
      team: "Emergency Operations",
      location: "Northern New Jersey",
      time: "Just now",
      recommendation: "Reroute field teams, protect critical equipment, and suspend low-priority travel."
    },
    health: 61,
    risk: "High"
  },
  server: {
    label: "Server Failure",
    incident: {
      id: 104,
      title: "Primary application cluster unavailable",
      severity: "Critical" as const,
      status: "Active" as const,
      team: "Platform Engineering",
      location: "US-East-1",
      time: "Just now",
      recommendation: "Fail over to the secondary cluster and begin root-cause diagnostics."
    },
    health: 49,
    risk: "Critical"
  }
};
