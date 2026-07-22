import { useEffect, useRef, useState } from "react";
import { Col, Container, Modal, Row } from "react-bootstrap";
import { FaExpand } from "react-icons/fa";

import SectionHeading from "../common/SectionHeading.jsx";

export default function HowItWorksSteps({ cms }) {
  const h2 = cms?.getBlocks?.("h2") || [];
  const h5 = cms?.getBlocks?.("h5") || [];
  const h6 = cms?.getBlocks?.("h6") || [];
  const p = cms?.getBlocks?.("p") || [];
  const divs = cms?.getBlocks?.("div") || [];
  const imgs = cms?.getBlocks?.("img") || [];

  const steps = Array.from({ length: 5 }, (_, index) => {
    const image = imgs[index + 1];

    return {
      label: h6[index]?.content || "",
      title: h5[index]?.content || "",
      description: p[index + 1]?.content || "",
      image: image?.src || image?.url || image?.content || "",
      imageAlt: image?.alt || h5[index]?.content || "",
    };
  });
  const stepCount = steps.length;

  const [activeStep, setActiveStep] = useState(0);
  const [showPreview, setShowPreview] = useState(false);
  const sectionRef = useRef(null);
  const navigationRef = useRef(null);

  useEffect(() => {
    let animationFrame;

    const updateActiveStep = () => {
      animationFrame = undefined;
      const section = sectionRef.current;

      if (!section || !window.matchMedia("(min-width: 992px)").matches) return;

      const bounds = section.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const scrollDistance = Math.max(section.offsetHeight - viewportHeight, 1);
      const progress = Math.max(0, Math.min(1, -bounds.top / scrollDistance));

      setActiveStep(
        Math.min(stepCount - 1, Math.floor(progress * stepCount)),
      );
    };

    const handleScroll = () => {
      if (!animationFrame)
        animationFrame = window.requestAnimationFrame(updateActiveStep);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    updateActiveStep();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
    };
  }, [stepCount]);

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
    <section
      ref={sectionRef}
      className="how-it-works reveal-section"
      style={{ "--how-it-works-scroll-height": `${100 + (stepCount - 1) * 65}svh` }}
    >
      <div className="how-it-works__sticky py-5">
        <Container className="reveal-animate">
        <SectionHeading
          eyebrow={divs[3]?.content || "Simple Setup"}
          title={h2[1]?.content || "How It Works"}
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
                key={step.label || index}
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
            {currentStep.image && (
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
                      src={currentStep.image}
                      alt={currentStep.imageAlt}
                    />
                    <span className="how-it-works__expand d-inline-flex align-items-center justify-content-center rounded-circle position-absolute">
                      <FaExpand aria-hidden="true" />
                    </span>
                  </button>
                  <img
                    className="img-fluid d-lg-none"
                    src={currentStep.image}
                    alt={currentStep.imageAlt}
                  />
                </div>
              </Col>
            )}
            <Col lg={currentStep.image ? 6 : 12}>
              <div className="how-it-works__copy">
                <p className="text-danger fw-bold text-uppercase mb-2">
                  {currentStep.label}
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
      </div>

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
          {currentStep.image && (
            <img
              className="how-it-works__preview-image img-fluid"
              src={currentStep.image}
              alt={currentStep.imageAlt}
            />
          )}
        </Modal.Body>
      </Modal>
    </section>
  );
}
