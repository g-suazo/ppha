import { Button, Form } from "react-bootstrap";
import { FaArrowLeft, FaCheck } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function StepFinish({
  errors,
  formData,
  onBack,
  onChange,
  onSubmit,
  submitting,
}) {
  return (
    <Form noValidate onSubmit={onSubmit}>
      <div className="signup-step__intro">
        <h3>Review and finish</h3>
        <p>Accept the policies below to send your signup request.</p>
      </div>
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
          <Form.Check.Label>
            I have read and agreed to the <Link to="/terms-use">Terms and Conditions</Link>.
          </Form.Check.Label>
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
          <Form.Check.Label>
            I accept and agree with the <Link to="/privacy-policy">Privacy Policy</Link>.
          </Form.Check.Label>
          <Form.Control.Feedback type="invalid">
            {errors.privacyAccepted}
          </Form.Control.Feedback>
        </Form.Check>
      </div>
      <div className="signup-step__buttons">
        <Button className="signup-back-button" onClick={onBack} type="button" variant="light">
          <FaArrowLeft aria-hidden="true" />
          Back
        </Button>
        <Button className="btn-primary-action" disabled={submitting} type="submit">
          <FaCheck aria-hidden="true" />
          {submitting ? "Sending..." : "Submit"}
        </Button>
      </div>
    </Form>
  );
}
