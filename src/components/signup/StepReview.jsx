import { Alert, Button } from "react-bootstrap";
import { FaArrowLeft, FaCheck } from "react-icons/fa";

const reviewFields = [
  ["Username", "username"],
  ["Phone", "phone"],
  ["Email", "email"],
  ["Website option", "websiteOption"],
  ["Active players", "activePlayers"],
];

export default function StepReview({ cms, formData, onBack, onSubmit, submitting, submitError }) {
  const p = cms?.getBlocks?.("p") || [];
  const renderHtml = cms?.renderHtml || ((html) => ({ __html: html || "" }));

  return (
    <div className="signup-review">
      <p
        className="signup-review__intro"
        dangerouslySetInnerHTML={renderHtml(
          p[3]?.content ||
            "Review your information before sending your registration request.",
        )}
      />
      <dl className="signup-review__details">
        {reviewFields.map(([label, field]) => (
          <div key={field}>
            <dt>{label}</dt>
            <dd>{formData[field] || "Not provided"}</dd>
          </div>
        ))}
      </dl>
      {submitError ? <Alert className="mt-3" variant="danger">{submitError}</Alert> : null}
      <div className="signup-step__buttons">
        <Button className="signup-back-button" onClick={onBack} type="button" variant="light">
          <FaArrowLeft aria-hidden="true" />
          Back
        </Button>
        <Button className="btn-primary-action" disabled={submitting} onClick={onSubmit} type="button">
          <FaCheck aria-hidden="true" />
          {submitting ? "Sending..." : "Send registration"}
        </Button>
      </div>
    </div>
  );
}
