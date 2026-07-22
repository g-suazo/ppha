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
  cms,
  error,
  formData,
  onBack,
  onChange,
  onNext,
}) {
  const h5 = cms?.getBlocks?.("h5") || [];
  const small = cms?.getBlocks?.("small") || [];
  const buttons = cms?.getBlocks?.("button") || [];
  const getText = cms?.getText || ((value = "") => String(value));
  const cmsOptions = options.map((option, index) => ({
    ...option,
    title: getText(h5[index]?.content) || option.title,
    detail: getText(small[index]?.content) || option.detail,
  }));

  return (
    <Form noValidate onSubmit={(event) => event.preventDefault()}>
      <div className="signup-option-grid">
        {cmsOptions.map((option) => {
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
          {getText(buttons[1]?.content) || "Back"}
        </Button>
        <Button className="btn-primary-action" onClick={onNext} type="button">
          {getText(buttons[2]?.content) || "Next"}
          <FaArrowRight aria-hidden="true" />
        </Button>
      </div>
    </Form>
  );
}
