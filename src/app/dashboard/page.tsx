const metrics = [
  { label: "Active admissions", value: "18", tone: "teal" },
  { label: "Pending discharges", value: "07", tone: "blue" },
  { label: "Rounds today", value: "12", tone: "amber" },
  { label: "Critical review", value: "04", tone: "rose" }
];

const wards = [
  { name: "Ward A", occupied: 18, capacity: 24 },
  { name: "Ward B", occupied: 14, capacity: 20 },
  { name: "ICU", occupied: 6, capacity: 8 }
];

const tasks = [
  "Admission bed allocation",
  "Doctor round note entry",
  "Medication reconciliation",
  "Discharge summary draft",
  "Lab result follow-up"
];

export default function DashboardPage() {
  return (
    <div className="ipd-page">
      <section className="ipd-hero">
        <div>
          <p className="ipd-kicker">Inpatient flow</p>
          <h2>IPD operations shell</h2>
          <p>
            A mock-first inpatient workspace for admissions, rounds, bed movement,
            and discharge planning.
          </p>
        </div>
        <div className="ipd-hero__panel">
          <span>Shift coordinator</span>
          <strong>Dr. Priya N.</strong>
          <small>Mock session active</small>
        </div>
      </section>

      <section className="ipd-metric-grid">
        {metrics.map((metric) => (
          <article key={metric.label} className={`ipd-metric ipd-metric--${metric.tone}`}>
            <span>{metric.label}</span>
            <strong>{metric.value}</strong>
          </article>
        ))}
      </section>

      <section className="ipd-surface-grid">
        <article className="ipd-panel">
          <div className="ipd-panel__header">
            <h3>Ward occupancy</h3>
            <span>Live snapshot</span>
          </div>
          <div className="ipd-ward-list">
            {wards.map((ward) => {
              const percentage = Math.round((ward.occupied / ward.capacity) * 100);
              return (
                <div key={ward.name} className="ipd-ward">
                  <div className="ipd-ward__row">
                    <strong>{ward.name}</strong>
                    <span>
                      {ward.occupied}/{ward.capacity}
                    </span>
                  </div>
                  <div className="ipd-track">
                    <div className="ipd-fill" style={{ width: `${percentage}%` }} />
                  </div>
                  <small>{percentage}% occupied</small>
                </div>
              );
            })}
          </div>
        </article>

        <article className="ipd-panel">
          <div className="ipd-panel__header">
            <h3>Today&apos;s checklist</h3>
            <span>Mock tasks</span>
          </div>
          <div className="ipd-task-list">
            {tasks.map((task, index) => (
              <div key={task} className="ipd-task">
                <span>{index + 1}</span>
                <p>{task}</p>
              </div>
            ))}
          </div>
        </article>
      </section>
    </div>
  );
}
