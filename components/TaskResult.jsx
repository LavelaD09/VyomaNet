import OutputCard from "./TaskOutputCard";
import LogsPanel from "./LogsPanel";

export default function TaskResult({ task }) {
  const outputs = task?.outputs || [];
  const logs = task?.logs || [];

  const founderSummary =
    logs.find((log) => log.toLowerCase().includes("founder agent summary")) || "";

  return (
    <div className="task-result">
      <div className="task-result-top">
        <div>
          <h3>{task.title}</h3>
          <p className="muted-text">{task.description}</p>
        </div>

        <div className="task-summary-pills">
          <span className="summary-pill">Status: {task.status}</span>
          <span className="summary-pill">Budget: {task.budget} cr</span>
          <span className="summary-pill">Spent: {task.total_cost} cr</span>
          <span className="summary-pill">
            Agents used: {task.selected_agent_ids?.length || 0}
          </span>
        </div>
      </div>

      {founderSummary ? (
        <div className="founder-summary-box">
          <strong>Founder summary</strong>
          <p>{founderSummary.replace("Founder agent summary: ", "")}</p>
        </div>
      ) : null}

      <div className="task-section">
        <h4>Outputs</h4>
        {outputs.length === 0 ? (
          <div className="empty-state">No outputs available.</div>
        ) : (
          <div className="outputs-grid">
            {outputs.map((output, index) => (
              <OutputCard key={`${output.agent_id}-${index}`} output={output} />
            ))}
          </div>
        )}
      </div>

      <div className="task-section">
        <h4>Decision logs</h4>
        <LogsPanel logs={logs} />
      </div>
    </div>
  );
}