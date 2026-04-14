export default function Leaderboard({ leaderboard = [] }) {
  if (!leaderboard.length) {
    return <div className="empty-state">No leaderboard data yet.</div>;
  }

  return (
    <div className="leaderboard">
      {leaderboard.map((item, index) => (
        <div key={item.id} className="leaderboard-row">
          <div className="leaderboard-left">
            <span className="rank-badge">#{index + 1}</span>
            <div>
              <p className="leader-name">{item.name}</p>
              <p className="muted-text">
                Rating {item.rating} · Executions {item.executions}
              </p>
            </div>
          </div>
          <strong>{item.wallet_balance} cr</strong>
        </div>
      ))}
    </div>
  );
}