export default function LiveFeed({ items = [] }) {
  if (!items.length) {
    return <div className="empty-state">No activity yet.</div>;
  }

  return (
    <div className="live-feed">
      {items.map((item, index) => (
        <div key={`${item}-${index}`} className="feed-item">
          <span className="feed-dot" />
          <p>{item}</p>
        </div>
      ))}
    </div>
  );
}