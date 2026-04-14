export default function LogsPanel({ logs = [] }) {
  if (!logs.length) {
    return <div className="empty-state">No logs available.</div>;
  }

  return (
    <div className="logs-panel">
      {logs.map((log, index) => (
        <div key={`${log}-${index}`} className="log-item">
          <span className="log-index">{index + 1}</span>
          <p>{log}</p>
        </div>
      ))}
    </div>
  );
}