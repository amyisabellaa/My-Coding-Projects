import type { Incident } from "@/lib/data";

export function IncidentTable({ incidents }: { incidents: Incident[] }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Incident</th>
            <th>Severity</th>
            <th>Status</th>
            <th>Team</th>
            <th>Location</th>
            <th>Recommendation</th>
          </tr>
        </thead>
        <tbody>
          {incidents.map((incident) => (
            <tr key={incident.id}>
              <td>
                <strong>{incident.title}</strong>
                <span className="muted block">{incident.time}</span>
              </td>
              <td><span className={`badge ${incident.severity.toLowerCase()}`}>{incident.severity}</span></td>
              <td>{incident.status}</td>
              <td>{incident.team}</td>
              <td>{incident.location}</td>
              <td className="recommendation">{incident.recommendation}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
