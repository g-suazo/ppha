import { FaCheck, FaCircle } from "react-icons/fa";
import ProgressCircle from "./ProgressCircle.jsx";

const steps = [
  "Account Information",
  "Website Option",
  "Active Players",
  "Finish",
];

export default function ProgressSidebar({
  activeStep,
  completedFields,
  completedSteps,
  percentage,
  totalFields,
}) {
  const currentStep = Math.min(activeStep + 1, steps.length);

  return (
    <aside className="signup-sidebar">
      <section className="signup-sidebar__card signup-sidebar__progress">
        <span className="signup-sidebar__eyebrow">Application progress</span>
        <h2>Almost there</h2>
        <ProgressCircle percentage={percentage} />
        <div className="signup-sidebar__metrics">
          <div>
            <strong>
              {completedFields}/{totalFields}
            </strong>
            <span>Required fields</span>
          </div>
          <div>
            <strong>
              {completedSteps.length}/{steps.length}
            </strong>
            <span>Steps completed</span>
          </div>
        </div>
        <p>
          Currently completing step {currentStep}: <strong>{steps[activeStep]}</strong>
        </p>
      </section>

      <section className="signup-sidebar__card">
        <h2 className="signup-sidebar__summary-title">Steps summary</h2>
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
