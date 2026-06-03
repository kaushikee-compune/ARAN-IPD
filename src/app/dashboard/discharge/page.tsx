const dischargeSteps = [
  "Doctor sign-off",
  "Pharmacy final bill",
  "Nursing discharge education",
  "Summary print and close encounter"
];

export default function DischargePage() {
  return (
    <div className="ipd-page">
      <section className="ipd-panel">
        <div className="ipd-panel__header">
          <h2>Discharge</h2>
          <span>Checkout flow</span>
        </div>
        <div className="ipd-stepper">
          {dischargeSteps.map((step, index) => (
            <div key={step} className="ipd-step">
              <strong>{index + 1}</strong>
              <span>{step}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
