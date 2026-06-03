const rounds = [
  { doctor: "Dr. Mehra", ward: "Ward A", note: "Review antibiotics and oxygen taper." },
  { doctor: "Dr. Nair", ward: "ICU", note: "Check ventilator settings and labs." },
  { doctor: "Dr. Khan", ward: "Ward B", note: "Prepare discharge summary draft." }
];

export default function RoundsPage() {
  return (
    <div className="ipd-page">
      <section className="ipd-panel">
        <div className="ipd-panel__header">
          <h2>Doctor Rounds</h2>
          <span>Visit notes</span>
        </div>
        <div className="ipd-note-list">
          {rounds.map((round) => (
            <article key={round.doctor} className="ipd-note-card">
              <strong>{round.doctor}</strong>
              <span>{round.ward}</span>
              <p>{round.note}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
