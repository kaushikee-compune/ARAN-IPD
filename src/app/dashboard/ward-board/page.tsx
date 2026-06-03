const beds = [
  { ward: "Ward A", free: 6, total: 24 },
  { ward: "Ward B", free: 4, total: 20 },
  { ward: "ICU", free: 2, total: 8 }
];

export default function WardBoardPage() {
  return (
    <div className="ipd-page">
      <section className="ipd-panel">
        <div className="ipd-panel__header">
          <h2>Ward Board</h2>
          <span>Bed movement overview</span>
        </div>
        <div className="ipd-board-grid">
          {beds.map((bed) => (
            <article key={bed.ward} className="ipd-board-card">
              <strong>{bed.ward}</strong>
              <span>{bed.free} beds free</span>
              <small>out of {bed.total}</small>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
