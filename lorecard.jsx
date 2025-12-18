import { useState } from "react";

const STEPS = ["pic", "story", "fundraise", "success"];

export default function LoreCard({ data }) {
  const [stepIndex, setStepIndex] = useState(0);
  const step = STEPS[stepIndex];

  const nextStep = () => {
    setStepIndex((prev) => (prev + 1) % STEPS.length);
  };

  return (
    <div className="lore-card" onClick={nextStep}>
      <div className="lore-inner">
        {step === "pic" && (
          <img
            src={data.image}
            alt={data.name}
            className="lore-img"
          />
        )}

        {step === "story" && (
          <>
            <h3>{data.name}</h3>
            <p>{data.story}</p>
          </>
        )}

        {step === "fundraise" && (
          <>
            <h3>Thesis</h3>
            <div className="thesis-box">{data.fundraise}</div>
          </>
        )}

        {step === "success" && (
          <div className="ath-badge">{data.ath}</div>
        )}
      </div>

      <div className="step-dots">
        {STEPS.map((_, i) => (
          <span key={i} className={i === stepIndex ? "active" : ""} />
        ))}
      </div>
    </div>
  );
}
<LoreCard
  data={{
    name: "AI16Z",
    image: "/ai16.jpg",
    story: "The first AI-managed venture fund.",
    fundraise: "Autonomous capital allocation via AI agents.",
    ath: "100x+ ATH"
  }}
/>
