import { FaCheck, FaChevronDown, FaLock } from "react-icons/fa";

export default function StepAccordion({
  active,
  children,
  completed,
  locked,
  onOpen,
  step,
  title,
}) {
  return (
    <article
      className={[
        "signup-step",
        active ? "is-active" : "",
        completed ? "is-completed" : "",
        locked ? "is-locked" : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <button
        aria-expanded={active}
        className="signup-step__header"
        disabled={locked}
        onClick={onOpen}
        type="button"
      >
        <span className="signup-step__number">
          {completed ? <FaCheck aria-hidden="true" /> : step}
        </span>
        <span className="signup-step__heading">
          <small>{completed ? "Completed" : active ? "In progress" : "Up next"}</small>
          <strong>{title}</strong>
        </span>
        <span className="signup-step__action">
          {locked ? <FaLock aria-hidden="true" /> : <FaChevronDown aria-hidden="true" />}
        </span>
      </button>

      <div className="signup-step__collapse" hidden={!active}>
        <div className="signup-step__body">{children}</div>
      </div>
    </article>
  );
}
