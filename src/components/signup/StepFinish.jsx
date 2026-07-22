import { Button, Form } from "react-bootstrap";
import { FaArrowLeft, FaCheck } from "react-icons/fa";

export default function StepFinish({
  cms,
  errors,
  formData,
  onBack,
  onChange,
  onSubmit,
  submitting,
}) {
  const buttons = cms?.getBlocks?.("button") || [];
  const labels = cms?.getBlocks?.("label") || [];
  const getText = cms?.getText || ((value = "") => String(value));
  const renderHtml = cms?.renderHtml || ((html) => ({ __html: html || "" }));

  return (
    <Form noValidate onSubmit={onSubmit}>
      <div className="signup-consent-list">
        <Form.Check className="signup-consent" id="signup-terms">
          <Form.Check.Input
            checked={formData.termsAccepted}
            isInvalid={Boolean(errors.termsAccepted)}
            name="termsAccepted"
            onChange={onChange}
            required
            type="checkbox"
          />
          <Form.Check.Label
            dangerouslySetInnerHTML={renderHtml(
              labels[6]?.content ||
                'I have read and agreed to the <a href="/terms-use">Terms and Conditions</a>.',
            )}
          />
          <Form.Control.Feedback type="invalid">
            {errors.termsAccepted}
          </Form.Control.Feedback>
        </Form.Check>
        <Form.Check className="signup-consent" id="signup-privacy">
          <Form.Check.Input
            checked={formData.privacyAccepted}
            isInvalid={Boolean(errors.privacyAccepted)}
            name="privacyAccepted"
            onChange={onChange}
            required
            type="checkbox"
          />
          <Form.Check.Label
            dangerouslySetInnerHTML={renderHtml(
              labels[7]?.content ||
                'I accept and agree with the <a href="/privacy-policy">Privacy Policy</a>.',
            )}
          />
          <Form.Control.Feedback type="invalid">
            {errors.privacyAccepted}
          </Form.Control.Feedback>
        </Form.Check>
      </div>
      <div className="signup-step__buttons">
        <Button className="signup-back-button" onClick={onBack} type="button" variant="light">
          <FaArrowLeft aria-hidden="true" />
          {getText(buttons[5]?.content) || "Back"}
        </Button>
        <Button className="btn-primary-action" disabled={submitting} type="submit">
          <FaCheck aria-hidden="true" />
          {submitting
            ? getText(buttons[7]?.content) || "Sending..."
            : getText(buttons[6]?.content) || "Review information"}
        </Button>
      </div>
    </Form>
  );
}
