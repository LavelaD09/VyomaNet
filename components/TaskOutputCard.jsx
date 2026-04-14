export default function TaskOutputCard({ output }) {
  return (
    <div className="output-card">
      <div className="output-card-top">
        <div>
          <h4>{output.subtask}</h4>
          <p className="muted-text">
            {output.agent_name} · {output.agent_id}
          </p>
        </div>

        <span className="cost-pill">{output.cost} cr</span>
      </div>

      {output.skill ? (
        <div className="output-meta-line">
          <span className="skill-pill">{output.skill}</span>
          {output.allocated_budget ? (
            <span className="skill-pill">Allocated: {output.allocated_budget} cr</span>
          ) : null}
        </div>
      ) : null}

      {output.expected_output ? (
        <div className="output-subsection">
          <strong>Expected output</strong>
          <p>{output.expected_output}</p>
        </div>
      ) : null}

      <div className="output-subsection">
        <strong>Delivered result</strong>
        <p className="prewrap-text">{output.result}</p>
      </div>
    </div>
  );
}