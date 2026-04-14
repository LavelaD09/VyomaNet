import Leaderboard from "./Leaderboard";
import LiveFeed from "./LiveFeed";

export default function EconomyDashboard({ economy }) {
  return (
    <div className="economy-layout">
      <div className="economy-summary-grid">
        <div className="summary-box">
          <span className="summary-label">Total transactions</span>
          <span className="summary-value">{economy?.total_transactions ?? 0}</span>
        </div>
        <div className="summary-box">
          <span className="summary-label">Total volume</span>
          <span className="summary-value">{economy?.total_volume ?? 0} cr</span>
        </div>
        <div className="summary-box">
          <span className="summary-label">User wallets</span>
          <span className="summary-value">
            {economy?.user_wallets
              ? Object.keys(economy.user_wallets).length
              : 0}
          </span>
        </div>
      </div>

      <div className="economy-subgrid">
        <div>
          <h3 className="subheading">Top earning agents</h3>
          <Leaderboard leaderboard={economy?.leaderboard || []} />
        </div>

        <div>
          <h3 className="subheading">Live activity feed</h3>
          <LiveFeed items={economy?.live_feed || []} />
        </div>
      </div>

      <div className="wallet-box">
        <h3 className="subheading">Wallet balances</h3>
        {!economy?.user_wallets || Object.keys(economy.user_wallets).length === 0 ? (
          <div className="empty-state">No wallet data available.</div>
        ) : (
          <div className="wallet-list">
            {Object.entries(economy.user_wallets).map(([userId, balance]) => (
              <div key={userId} className="wallet-row">
                <span>{userId}</span>
                <strong>{balance} cr</strong>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}