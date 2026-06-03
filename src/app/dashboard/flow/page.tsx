const lanes = [
  "Admission",
  "Bed allocation",
  "Round notes",
  "Orders",
  "Discharge"
];

export default function FlowPage() {
  return (
    <div className="ipd-page">
      <section className="ipd-panel">
        <div className="ipd-panel__header">
          <h2>IPD Flow</h2>
          <span>Mock sequence</span>
        </div>
        <div className="ipd-flow">
          {lanes.map((lane, index) => (
            <div key={lane} className="ipd-flow__node">
              <span>{index + 1}</span>
              <strong>{lane}</strong>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
