import { useEffect, useRef, useState } from "react";
import { Col, Container, Modal, Row } from "react-bootstrap";
import { FaExpand } from "react-icons/fa";

import SectionHeading from "../common/SectionHeading.jsx";

const stepImages = import.meta.glob("../../assets/features-steps/*", {
  eager: true,
  import: "default",
  query: "?url",
});

const fallbackImage = stepImages["../../assets/features-steps/step-1.png"];

const steps = [
  {
    title: "Sign Up",
    description:
      "Create your Pay Per Head Agents account by completing our quick registration form.",
    image: "step-1.png",
  },
  {
    title: "Customize Your Platform",
    description:
      "Configure betting limits, player profiles, and betting options to match the way you run your sportsbook.",
    image: "step-2.png",
  },
  {
    title: "Add Players",
    description:
      "Invite players to your sportsbook and give each one secure access to place bets, view odds, and manage activity.",
    image: "step-3.png",
  },
  {
    title: "Manage Your Book",
    description:
      "Monitor player activity, manage betting lines, and use comprehensive reporting tools to make informed decisions.",
    image: "step-4.png",
  },
  {
    title: "Pay Per Player",
    description:
      "Pay one fixed weekly fee for each active player, with platform services and dedicated support included.",
    image: "step-5.png",
  },
].map((step) => ({
  ...step,
  imageSrc:
    stepImages[`../../assets/features-steps/${step.image}`] || fallbackImage,
}));

export default function HowItWorksSteps() {
  const [activeStep, setActiveStep] = useState(0);
  const [showPreview, setShowPreview] = useState(false);
  const sectionRef = useRef(null);
  const navigationRef = useRef(null);

  useEffect(() => {
    let animationFrame;

    const updateActiveStep = () => {
      animationFrame = undefined;
      const section = sectionRef.current;

      if (!section) return;

      const bounds = section.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const isVisible =
        bounds.top < viewportHeight * 0.8 &&
        bounds.bottom > viewportHeight * 0.2;

      if (!isVisible) return;

      const progress = Math.max(
        0,
        Math.min(
          1,
          (viewportHeight * 0.65 - bounds.top) / Math.max(bounds.height, 1),
        ),
      );
      setActiveStep(
        Math.min(steps.length - 1, Math.floor(progress * steps.length)),
      );
    };

    const handleScroll = () => {
      if (!animationFrame)
        animationFrame = window.requestAnimationFrame(updateActiveStep);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  const selectStep = (index) => {
    setActiveStep(index);

    const navigation = navigationRef.current;

    if (navigation && navigation.scrollWidth > navigation.clientWidth) {
      navigation
        .querySelector(`[data-step="${index}"]`)
        ?.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
          inline: "center",
        });
    }
  };

  const currentStep = steps[activeStep];

  return (
    <section ref={sectionRef} className="how-it-works py-5">
      <Container>
        <SectionHeading
          eyebrow="Simple Setup"
          title="How It Works"
          text="Follow a straightforward path from account creation to managing your sportsbook"
        />

        <div
          ref={navigationRef}
          className="how-it-works__navigation d-flex overflow-x-auto py-3 mb-4 mb-lg-5"
          role="tablist"
          aria-label="How it works steps"
        >
          {steps.map((step, index) => {
            const isActive = index === activeStep;
            const isCompleted = index < activeStep;

            return (
              <button
                key={step.title}
                type="button"
                data-step={index}
                className={`how-it-works__step flex-shrink-0 border-0 bg-transparent p-0 ${
                  isActive ? "is-active text-danger" : ""
                } ${isCompleted ? "is-completed" : ""}`}
                role="tab"
                aria-selected={isActive}
                aria-controls="how-it-works-panel"
                onClick={() => selectStep(index)}
              >
                <span className="how-it-works__marker d-inline-flex align-items-center justify-content-center rounded-circle fw-bold">
                  {index + 1}
                </span>
                <span className="d-block fw-semibold mt-3">{step.title}</span>
              </button>
            );
          })}
        </div>

        <div
          id="how-it-works-panel"
          className="how-it-works__panel py-4 py-lg-5"
          role="tabpanel"
        >
          <Row
            key={currentStep.title}
            className="how-it-works__content align-items-center g-4 g-lg-5"
          >
            <Col lg={6}>
              <div className="how-it-works__visual d-flex align-items-center justify-content-center">
                <button
                  type="button"
                  className="how-it-works__preview-trigger d-none d-lg-block border-0 bg-transparent p-0 position-relative"
                  onClick={() => setShowPreview(true)}
                  aria-label={`Enlarge ${currentStep.title} image`}
                >
                  <img
                    className="img-fluid"
                    src={currentStep.imageSrc}
                    alt={`${currentStep.title} process step`}
                  />
                  <span className="how-it-works__expand d-inline-flex align-items-center justify-content-center rounded-circle position-absolute">
                    <FaExpand aria-hidden="true" />
                  </span>
                </button>
                <img
                  className="img-fluid d-lg-none"
                  src={currentStep.imageSrc}
                  alt={`${currentStep.title} process step`}
                />
              </div>
            </Col>
            <Col lg={6}>
              <div className="how-it-works__copy">
                <p className="text-danger fw-bold text-uppercase mb-2">
                  Step {activeStep + 1}
                </p>
                <h3 className="display-6 fw-bold mb-3">{currentStep.title}</h3>
                <p className="text-secondary fs-5 mb-0">
                  {currentStep.description}
                </p>
              </div>
            </Col>
          </Row>
        </div>
      </Container>

      <Modal
        show={showPreview}
        onHide={() => setShowPreview(false)}
        centered
        size="xl"
        dialogClassName="how-it-works__modal"
        contentClassName="bg-transparent border-0"
        aria-labelledby="how-it-works-preview-title"
      >
        <Modal.Header
          closeButton
          closeVariant="white"
          className="border-0 pb-0"
        >
          <Modal.Title id="how-it-works-preview-title" className="text-light">
            {currentStep.title}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="d-flex align-items-center justify-content-center p-3 p-xl-4">
          <img
            className="how-it-works__preview-image img-fluid"
            src={currentStep.imageSrc}
            alt={`${currentStep.title} enlarged process step`}
          />
        </Modal.Body>
      </Modal>
    </section>
  );
}
