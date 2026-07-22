import { useEffect, useRef, useState } from "react";
import { Alert, Col, Container, Row } from "react-bootstrap";
import ConfirmationPage from "../../components/signup/ConfirmationPage.jsx";
import ProgressSidebar from "../../components/signup/ProgressSidebar.jsx";
import StepAccordion from "../../components/signup/StepAccordion.jsx";
import StepAccount from "../../components/signup/StepAccount.jsx";
import StepActivePlayers from "../../components/signup/StepActivePlayers.jsx";
import StepFinish from "../../components/signup/StepFinish.jsx";
import StepReview from "../../components/signup/StepReview.jsx";
import StepWebsiteOption from "../../components/signup/StepWebsiteOption.jsx";
import useFormProgress from "../../hooks/useFormProgress.js";
import { prepareForm, submitForm } from "../../api/submitForm.js";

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
  "Review",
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
  if (step === 2) {
    const activePlayers = Number(formData.activePlayers);
    if (!Number.isInteger(activePlayers) || activePlayers < 1 || activePlayers > 1000000) {
      return { activePlayers: "Enter a whole number between 1 and 1,000,000." };
    }
  }
  if (step === 3) {
    const errors = {};
    if (!formData.termsAccepted) errors.termsAccepted = "You must accept the Terms and Conditions.";
    if (!formData.privacyAccepted) errors.privacyAccepted = "You must accept the Privacy Policy.";
    return errors;
  }

  return {};
}

export default function SignupWizard({ cms }) {
  const [activeStep, setActiveStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState([]);
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState(initialFormData);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [formInitError, setFormInitError] = useState("");
  const [formSecurity, setFormSecurity] = useState({ csrfToken: "", honeypotName: "" });
  const stepRefs = useRef([]);
  const progress = useFormProgress(formData);
  const h1 = cms?.getBlocks?.("h1") || [];
  const h4 = cms?.getBlocks?.("h4") || [];
  const p = cms?.getBlocks?.("p") || [];
  const getText = cms?.getText || ((value = "") => String(value));
  const cmsStepTitles = stepTitles.map(
    (title, index) => getText(h4[index]?.content) || title,
  );

  useEffect(() => {
    prepareForm("signup").then(setFormSecurity).catch(() => {
      setFormInitError("The registration form could not be initialized. Please refresh the page and try again.");
    });
  }, []);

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

    if (step < cmsStepTitles.length - 1) {
      setActiveStep(step + 1);
      scrollToStep(step + 1);
    }
  };

  const handleReview = (event) => {
    event.preventDefault();
    completeStep(3);
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    setSubmitError("");

    try {
      await submitForm("signup", {
        username: formData.username,
        phone: formData.phone,
        email: formData.email,
        password: formData.password,
        websiteOption: formData.websiteOption,
        activePlayers: formData.activePlayers,
        termsAccepted: formData.termsAccepted,
        privacyAccepted: formData.privacyAccepted,
        [formSecurity.honeypotName]: "",
      }, formSecurity.csrfToken);
      setCompletedSteps([0, 1, 2, 3, 4]);
      setSubmitted(true);
      setFormSecurity({ csrfToken: "", honeypotName: "" });
      prepareForm("signup").then(setFormSecurity).catch(() => {});
    } catch (error) {
      setSubmitError(error.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleConfirmationClose = () => {
    setSubmitted(false);
    setActiveStep(0);
    setCompletedSteps([]);
    setErrors({});
    setFormData(initialFormData);
    setSubmitError("");

    window.setTimeout(() => {
      document.querySelector(".signup-wizard-hero")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 120);
  };

  return (
    <section className="signup-wizard-page">
      <Container>
        <header className="signup-wizard-hero">
          <h1>{getText(h1[0]?.content) || "Ready to Get Started?"}</h1>
          <p>
            {getText(p[0]?.content) ||
              "Begin your journey by creating an account with us. It’s quick and easy! Follow these simple steps, and you'll be well on your way to launching your own successful online sportsbook."}
          </p>
        </header>

        {formInitError ? <Alert variant="danger">{formInitError}</Alert> : null}

        <Row className="g-4 g-xl-5 align-items-start">
          <Col lg={8}>
            <div className="signup-wizard-steps">
              {cmsStepTitles.map((title, index) => (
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
                        cms={cms}
                        errors={errors}
                        formData={formData}
                        onBlur={handleBlur}
                        onChange={updateField}
                        onNext={() => completeStep(0)}
                      />
                    ) : null}
                    {index === 1 ? (
                      <StepWebsiteOption
                        cms={cms}
                        error={errors.websiteOption}
                        formData={formData}
                        onBack={() => openStep(0)}
                        onChange={updateField}
                        onNext={() => completeStep(1)}
                      />
                    ) : null}
                    {index === 2 ? (
                      <StepActivePlayers
                        cms={cms}
                        error={errors.activePlayers}
                        formData={formData}
                        onBack={() => openStep(1)}
                        onChange={updateField}
                        onNext={() => completeStep(2)}
                      />
                    ) : null}
                    {index === 3 ? (
                      <StepFinish
                        cms={cms}
                        errors={errors}
                        formData={formData}
                        onBack={() => openStep(2)}
                        onChange={updateField}
                        onSubmit={handleReview}
                        submitting={submitting}
                      />
                    ) : null}
                    {index === 4 ? (
                      <StepReview
                        cms={cms}
                        formData={formData}
                        onBack={() => openStep(3)}
                        onSubmit={handleSubmit}
                        submitting={submitting || !formSecurity.csrfToken}
                        submitError={submitError}
                      />
                    ) : null}
                  </StepAccordion>
                </div>
              ))}
            </div>
          </Col>
          <Col lg={4}>
            <ProgressSidebar
              cms={cms}
              activeStep={activeStep}
              completedFields={progress.completedFields}
              completedSteps={completedSteps}
              percentage={progress.percentage}
              totalFields={progress.totalFields}
              steps={cmsStepTitles}
            />
          </Col>
        </Row>
      </Container>
      <ConfirmationPage
        cms={cms}
        onClose={handleConfirmationClose}
        show={submitted}
      />
    </section>
  );
}
