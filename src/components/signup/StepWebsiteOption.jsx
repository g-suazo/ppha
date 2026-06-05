import { Button, Form } from "react-bootstrap";
import { FaArrowLeft, FaArrowRight, FaCheck } from "react-icons/fa";

const options = [
  {
    value: "Option 1",
    title: "Pay Per Head Agents Websites",
    detail: "Free",
  },
  {
    value: "Option 2",
    title: "Website from Templates",
    detail: "Choose a proven layout",
  },
  {
    value: "Option 3",
    title: "Custom Made Website",
    detail: "Built around your brand",
  },
];

export default function StepWebsiteOption({
  error,
  formData,
  onBack,
  onChange,
  onNext,
}) {
  return (
    <Form noValidate onSubmit={(event) => event.preventDefault()}>
      <div className="signup-step__intro">
        <h3>Choose your website experience</h3>
        <p>Select the option that best matches how you want to launch.</p>
      </div>
      <div className="signup-option-grid">
        {options.map((option) => {
          const selected = formData.websiteOption === option.value;

          return (
            <Form.Label
              className={`signup-option ${selected ? "is-selected" : ""}`}
              key={option.value}
            >
              <Form.Check.Input
                checked={selected}
                name="websiteOption"
                onChange={onChange}
                type="radio"
                value={option.value}
              />
              <span className="signup-option__check">
                <FaCheck aria-hidden="true" />
              </span>
              <strong>{option.title}</strong>
              <small>{option.detail}</small>
            </Form.Label>
          );
        })}
      </div>
      {error ? <div className="signup-field-error">{error}</div> : null}
      <div className="signup-step__buttons">
        <Button className="signup-back-button" onClick={onBack} type="button" variant="light">
          <FaArrowLeft aria-hidden="true" />
          Back
        </Button>
        <Button className="btn-primary-action" onClick={onNext} type="button">
          Next
          <FaArrowRight aria-hidden="true" />
        </Button>
      </div>
    </Form>
  );
}
