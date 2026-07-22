import { FaCheck, FaCircle } from "react-icons/fa";
import ProgressCircle from "./ProgressCircle.jsx";

const defaultSteps = [
  "Account Information",
  "Website Option",
  "Active Players",
  "Finish",
];

export default function ProgressSidebar({
  activeStep,
  cms,
  completedFields,
  completedSteps,
  percentage,
  steps = defaultSteps,
  totalFields,
}) {
  const h2 = cms?.getBlocks?.("h2") || [];
  const h5 = cms?.getBlocks?.("h5") || [];
  const divs = cms?.getBlocks?.("div") || [];
  const p = cms?.getBlocks?.("p") || [];
  const getText = cms?.getText || ((value = "") => String(value));
  const currentStep = Math.min(activeStep + 1, steps.length);

  return (
    <aside className="signup-sidebar">
      <section className="signup-sidebar__card signup-sidebar__progress">
        <span className="signup-sidebar__eyebrow">
          {getText(divs[0]?.content) || "Application progress"}
        </span>
        <h2>{getText(h2[1]?.content) || "Almost there"}</h2>
        <ProgressCircle
          completeLabel={getText(divs[1]?.content) || "Complete"}
          percentage={percentage}
        />
        <div className="signup-sidebar__metrics">
          <div>
            <strong>
              {completedFields}/{totalFields}
            </strong>
            <span>{getText(divs[2]?.content) || "Required fields"}</span>
          </div>
          <div>
            <strong>
              {completedSteps.length}/{steps.length}
            </strong>
            <span>{getText(divs[3]?.content) || "Steps completed"}</span>
          </div>
        </div>
        <p>
          {getText(p[3]?.content) || "Currently completing step"} {currentStep}:{" "}
          <strong>{steps[activeStep]}</strong>
        </p>
      </section>

      <section className="signup-sidebar__card">
        <h2 className="signup-sidebar__summary-title">
          {getText(h5[2]?.content) || "Steps summary"}
        </h2>
        <ol className="signup-step-summary">
          {steps.map((step, index) => {
            const completed = completedSteps.includes(index);
            const active = activeStep === index;
            const status = completed ? "Completed" : active ? "Active" : "Pending";

            return (
              <li
                className={[
                  "signup-step-summary__item",
                  completed ? "is-completed" : "",
                  active ? "is-active" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                key={step}
              >
                <span className="signup-step-summary__marker">
                  {completed ? <FaCheck aria-hidden="true" /> : <FaCircle aria-hidden="true" />}
                </span>
                <span>
                  <strong>
                    {index + 1}. {step}
                  </strong>
                  <small>{status}</small>
                </span>
              </li>
            );
          })}
        </ol>
      </section>
    </aside>
  );
}
