export default function AgentCard({ agent }) {
  return (
    <div className="agent-card">
      <div className="agent-card-top">
        <div>
          <h3>{agent.name}</h3>
          <p className="agent-role">{agent.role}</p>
        </div>

        <span
          className={`status-badge ${
            agent.status === "active" ? "status-active" : "status-inactive"
          }`}
        >
          {agent.status}
        </span>
      </div>

      <p className="agent-description">{agent.description}</p>

      <div className="skills-wrap">
        {agent.skills?.map((skill) => (
          <span key={skill} className="skill-pill">
            {skill}
          </span>
        ))}
      </div>

      <div className="agent-meta-grid">
        <div className="mini-stat">
          <span className="mini-label">Price</span>
          <span className="mini-value">{agent.price} cr</span>
        </div>
        <div className="mini-stat">
          <span className="mini-label">Rating</span>
          <span className="mini-value">{agent.rating}</span>
        </div>
        <div className="mini-stat">
          <span className="mini-label">Success</span>
          <span className="mini-value">
            {Math.round((agent.success_rate || 0) * 100)}%
          </span>
        </div>
        <div className="mini-stat">
          <span className="mini-label">Wallet</span>
          <span className="mini-value">{agent.wallet_balance} cr</span>
        </div>
      </div>
    </div>
  );
}