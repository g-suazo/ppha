import { useRef, useState } from "react";
import { Alert, Col, Container, Row } from "react-bootstrap";
import { FaCheckCircle, FaShieldAlt } from "react-icons/fa";
import ProgressSidebar from "../components/signup/ProgressSidebar.jsx";
import StepAccordion from "../components/signup/StepAccordion.jsx";
import StepAccount from "../components/signup/StepAccount.jsx";
import StepActivePlayers from "../components/signup/StepActivePlayers.jsx";
import StepFinish from "../components/signup/StepFinish.jsx";
import StepWebsiteOption from "../components/signup/StepWebsiteOption.jsx";
import useFormProgress from "../hooks/useFormProgress.js";

const initialFormData = {
  username: "",
  phone: "",
  email: "",
  password: "",
  confirmPassword: "",
  websiteOption: "",
  activePlayers: "",
  termsAccepted: false,
  privacyAccepted: false,
};

const stepTitles = [
  "Account Information",
  "Select Your Preferred Website Option",
  "Amount of Active Players",
  "Finish",
];

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateAccount(formData) {
  const errors = {};

  if (!formData.username.trim()) errors.username = "Username is required.";
  if (!formData.phone.trim()) errors.phone = "Phone is required.";
  if (!emailPattern.test(formData.email.trim())) errors.email = "Enter a valid email address.";
  if (formData.password.length < 8) errors.password = "Use at least 8 characters.";
  if (formData.confirmPassword !== formData.password || !formData.confirmPassword) {
    errors.confirmPassword = "Passwords must match.";
  }

  return errors;
}

function validateStep(step, formData) {
  if (step === 0) return validateAccount(formData);
  if (step === 1 && !formData.websiteOption) {
    return { websiteOption: "Select a website option to continue." };
  }
  if (step === 2 && Number(formData.activePlayers) < 1) {
    return { activePlayers: "Enter at least one active player." };
  }
  if (step === 3) {
    const errors = {};
    if (!formData.termsAccepted) errors.termsAccepted = "You must accept the Terms and Conditions.";
    if (!formData.privacyAccepted) errors.privacyAccepted = "You must accept the Privacy Policy.";
    return errors;
  }

  return {};
}

export default function SignupWizard() {
  const [activeStep, setActiveStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState([]);
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState(initialFormData);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const stepRefs = useRef([]);
  const progress = useFormProgress(formData);

  const scrollToStep = (step) => {
    window.setTimeout(() => {
      stepRefs.current[step]?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 120);
  };

  const updateField = (event) => {
    const { checked, name, type, value } = event.target;
    const nextValue = type === "checkbox" ? checked : value;

    setFormData((current) => ({ ...current, [name]: nextValue }));
    setErrors((current) => {
      if (!current[name]) return current;
      const nextErrors = { ...current };
      delete nextErrors[name];
      return nextErrors;
    });
  };

  const handleBlur = (event) => {
    const { name } = event.target;
    const accountErrors = validateAccount(formData);

    setErrors((current) => {
      const nextErrors = { ...current };
      if (accountErrors[name]) nextErrors[name] = accountErrors[name];
      else delete nextErrors[name];
      return nextErrors;
    });
  };

  const openStep = (step) => {
    if (step > completedSteps.length) return;
    setActiveStep(step);
    scrollToStep(step);
  };

  const completeStep = (step) => {
    const stepErrors = validateStep(step, formData);
    setErrors(stepErrors);
    if (Object.keys(stepErrors).length) return;

    setCompletedSteps((current) =>
      current.includes(step) ? current : [...current, step].sort((a, b) => a - b),
    );

    if (step < stepTitles.length - 1) {
      setActiveStep(step + 1);
      scrollToStep(step + 1);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const stepErrors = validateStep(3, formData);
    setErrors(stepErrors);
    if (Object.keys(stepErrors).length) return;

    setSubmitting(true);
    setCompletedSteps([0, 1, 2, 3]);
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 450);
  };

  return (
    <section className="signup-wizard-page">
      <Container>
        <header className="signup-wizard-hero">
          <span className="signup-wizard-hero__eyebrow">
            <FaShieldAlt aria-hidden="true" />
            Secure agent onboarding
          </span>
          <h1>Launch your sportsbook with confidence</h1>
          <p>
            Complete the guided setup below. Your progress updates automatically while
            you move through each step.
          </p>
        </header>

        {submitted ? (
          <Alert className="signup-success" variant="success">
            <FaCheckCircle aria-hidden="true" />
            <div>
              <h2>Your signup request is ready</h2>
              <p>
                Thank you, {formData.username}. Our setup team will contact you shortly.
              </p>
            </div>
          </Alert>
        ) : null}

        <Row className="g-4 g-xl-5 align-items-start">
          <Col lg={8}>
            <div className="signup-wizard-steps">
              {stepTitles.map((title, index) => (
                <div
                  className="signup-wizard-steps__anchor"
                  key={title}
                  ref={(element) => {
                    stepRefs.current[index] = element;
                  }}
                >
                  <StepAccordion
                    active={activeStep === index}
                    completed={completedSteps.includes(index)}
                    locked={index > completedSteps.length}
                    onOpen={() => openStep(index)}
                    step={index + 1}
                    title={title}
                  >
                    {index === 0 ? (
                      <StepAccount
                        errors={errors}
                        formData={formData}
                        onBlur={handleBlur}
                        onChange={updateField}
                        onNext={() => completeStep(0)}
                      />
                    ) : null}
                    {index === 1 ? (
                      <StepWebsiteOption
                        error={errors.websiteOption}
                        formData={formData}
                        onBack={() => openStep(0)}
                        onChange={updateField}
                        onNext={() => completeStep(1)}
                      />
                    ) : null}
                    {index === 2 ? (
                      <StepActivePlayers
                        error={errors.activePlayers}
                        formData={formData}
                        onBack={() => openStep(1)}
                        onChange={updateField}
                        onNext={() => completeStep(2)}
                      />
                    ) : null}
                    {index === 3 ? (
                      <StepFinish
                        errors={errors}
                        formData={formData}
                        onBack={() => openStep(2)}
                        onChange={updateField}
                        onSubmit={handleSubmit}
                        submitting={submitting}
                      />
                    ) : null}
                  </StepAccordion>
                </div>
              ))}
            </div>
          </Col>
          <Col lg={4}>
            <ProgressSidebar
              activeStep={activeStep}
              completedFields={progress.completedFields}
              completedSteps={completedSteps}
              percentage={progress.percentage}
              totalFields={progress.totalFields}
            />
          </Col>
        </Row>
      </Container>
    </section>
  );
}
