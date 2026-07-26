import { useMemo, useState } from "react";
import { IncidentTable } from "@/components/IncidentTable";
import { StatCard } from "@/components/StatCard";
import { baseIncidents, scenarios, type Incident } from "@/lib/data";

type ScenarioKey = keyof typeof scenarios;

export default function App() {
  const [incidents, setIncidents] = useState<Incident[]>(baseIncidents);
  const [health, setHealth] = useState(84);
  const [risk, setRisk] = useState("Moderate");
  const [eventLog, setEventLog] = useState<string[]>([
    "08:41 — Security team contained a phishing message",
    "08:35 — Operations opened a flood monitoring case",
    "08:22 — Platform latency crossed the warning threshold",
    "08:14 — Unusual authentication activity detected"
  ]);

  const criticalCount = useMemo(
    () => incidents.filter((incident) => incident.severity === "Critical" || incident.severity === "High").length,
    [incidents]
  );

  function runScenario(key: ScenarioKey) {
    const scenario = scenarios[key];
    setIncidents((current) => [scenario.incident, ...current.filter((item) => item.id !== scenario.incident.id)]);
    setHealth(scenario.health);
    setRisk(scenario.risk);
    setEventLog((current) => [`Just now — ${scenario.label} simulation started`, ...current].slice(0, 6));
  }

  function resetSimulation() {
    setIncidents(baseIncidents);
    setHealth(84);
    setRisk("Moderate");
    setEventLog([
      "08:41 — Security team contained a phishing message",
      "08:35 — Operations opened a flood monitoring case",
      "08:22 — Platform latency crossed the warning threshold",
      "08:14 — Unusual authentication activity detected"
    ]);
  }

  return (
    <main>
      <aside className="sidebar">
        <div>
          <div className="brand-mark">S</div>
          <h1>Sentinel AI</h1>
          <p className="muted">Operational Intelligence</p>
        </div>
        <nav>
          <a className="active" href="#overview">Overview</a>
          <a href="#incidents">Incidents</a>
          <a href="#timeline">Timeline</a>
          <a href="#analytics">Analytics</a>
        </nav>
        <div className="sidebar-footer">
          <div className="status-dot" /> Systems connected
        </div>
      </aside>

      <section className="content">
        <header className="topbar">
          <div>
            <p className="eyebrow">COMMAND CENTER</p>
            <h2>Operational Overview</h2>
            <p className="muted">Monitor incidents, assess risk, and coordinate response actions.</p>
          </div>
          <button className="secondary" onClick={resetSimulation}>Reset simulation</button>
        </header>

        <section id="overview" className="stats-grid">
          <StatCard label="Operational Health" value={`${health}/100`} detail={health > 70 ? "Stable with minor disruptions" : "Immediate action required"} />
          <StatCard label="Active Incidents" value={incidents.filter((i) => i.status !== "Resolved").length} detail="Across cyber and operations" />
          <StatCard label="High Priority" value={criticalCount} detail="Critical or high severity" />
          <StatCard label="Current Risk" value={risk} detail="Calculated from live incident data" />
        </section>

        <section className="panel simulator">
          <div>
            <p className="eyebrow">SCENARIO ENGINE</p>
            <h3>Simulate an operational disruption</h3>
            <p className="muted">Trigger a scenario and watch the dashboard update in real time.</p>
          </div>
          <div className="scenario-actions">
            {(Object.keys(scenarios) as ScenarioKey[]).map((key) => (
              <button key={key} onClick={() => runScenario(key)}>{scenarios[key].label}</button>
            ))}
          </div>
        </section>

        <section className="two-column">
          <article id="timeline" className="panel">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">LIVE FEED</p>
                <h3>Incident Timeline</h3>
              </div>
              <span className="live-pill">LIVE</span>
            </div>
            <div className="timeline">
              {eventLog.map((event, index) => (
                <div className="timeline-item" key={`${event}-${index}`}>
                  <div className="timeline-node" />
                  <p>{event}</p>
                </div>
              ))}
            </div>
          </article>

          <article id="analytics" className="panel">
            <p className="eyebrow">AI RECOMMENDATION</p>
            <h3>Priority Action</h3>
            <p className="recommendation-large">
              {incidents[0]?.recommendation ?? "No immediate action is required."}
            </p>
            <div className="risk-meter">
              <div className="risk-fill" style={{ width: `${Math.max(20, 100 - health)}%` }} />
            </div>
            <p className="muted">Risk pressure: {100 - health}%</p>
          </article>
        </section>

        <section id="incidents" className="panel incidents-panel">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">OPERATIONS QUEUE</p>
              <h3>Active Incidents</h3>
            </div>
            <span className="muted">{incidents.length} records</span>
          </div>
          <IncidentTable incidents={incidents} />
        </section>
      </section>
    </main>
  );
}
