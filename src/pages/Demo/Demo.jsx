import { useEffect, useState } from "react";
import { Alert, Button, Col, Container, Form, Row } from "react-bootstrap";
import { FaCheckCircle } from "react-icons/fa";
import InternalHeader from "../../components/common/InternalHeader.jsx";
import CTACasino from "../../components/common/CTACasino.jsx";
import ContactInfo from "../../components/common/ContactInfo.jsx";
import PageHelmet from "../../components/common/PageHelmet.jsx";
import SectionHeading from "../../components/common/SectionHeading.jsx";
import useCmsPage from "../../hooks/useCmsPage.js";
import { prepareForm, submitForm } from "../../api/submitForm.js";

const demoFeatures = [
  {
    title: "Simple to Use",
    text: "Experience our user-friendly interface designed to streamline your daily tasks and save you time.",
  },
  {
    title: "All-in-One Bookmaking Suite",
    text: "Explore the tools and capabilities built specifically to help bookmakers succeed.",
  },
  {
    title: "Tailored for Your Needs",
    text: "See how you can customize the platform to match your unique needs and preferences.",
  },
  {
    title: "Make Smarter Choices with Insights",
    text: "Gain valuable insights into how our platform can help you manage and grow your business effectively.",
  },
];

export default function Demo() {
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null);
  const [formSecurity, setFormSecurity] = useState({ csrfToken: "", honeypotName: "" });

  useEffect(() => {
    prepareForm("demo").then(setFormSecurity).catch(() => {
      setStatus({
        type: "danger",
        message: "The demo form could not be initialized. Please refresh the page and try again.",
      });
    });
  }, []);
  const { helmet, getBlocks, getText, renderHtml } = useCmsPage("Demo", {
    defaultHelmet: {
      title: "Demo | Pay Per Head Agents",
      description: "Request a Pay Per Head Agents demo.",
    },
  });

  const divs = getBlocks("div");
  const h1 = getBlocks("h1");
  const h2 = getBlocks("h2");
  const h4 = getBlocks("h4");
  const h5 = getBlocks("h5");
  const p = getBlocks("p");

  const cmsDemoFeatures = demoFeatures.map((feature, featureIndex) => ({
    ...feature,
    title: h5[featureIndex]?.content || feature.title,
    text: p[featureIndex + 1]?.content || feature.text,
  }));

  const formFields = [
    { fallback: "Name", name: "name", type: "text", maxLength: 100, placeholder: "Your name" },
    { fallback: "Email", name: "email", type: "email", maxLength: 254, placeholder: "you@example.com" },
    { fallback: "Phone", name: "phone", type: "tel", maxLength: 30, placeholder: "Your phone number" },
  ];

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    setSubmitting(true);
    setStatus(null);

    try {
      const values = Object.fromEntries(new FormData(form).entries());
      await submitForm("demo", values, formSecurity.csrfToken);
      form.reset();
      setFormSecurity({ csrfToken: "", honeypotName: "" });
      prepareForm("demo").then(setFormSecurity).catch(() => {});
      setStatus({ type: "success", message: "Thank you. Your demo request was sent successfully." });
    } catch (error) {
      setStatus({ type: "danger", message: error.message });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="demo-page">
      <PageHelmet helmet={helmet} />
      <InternalHeader
        eyebrow={
          getText(divs[0]?.content) ||
          "See How PayPerHeadAgents Can Work for You:"
        }
        title={getText(h1[0]?.content) || "Request a Free Demo"}
        text=""
      />
      <section className="content-section reveal-section">
        <Container>
          <div className="demo-intro-block reveal-animate">
            <p
              className="accent-copy mb-0"
              dangerouslySetInnerHTML={renderHtml(
                p[0]?.content ||
                  "Take control of your sportsbook with a free, <strong>self-guided demo of the PayPerHeadAgents platform.</strong> Explore the features and functionality at your own pace, then decide whether it fits the way you manage players, lines, limits, and reports.",
              )}
            />
          </div>

          <Row className="g-5 align-items-stretch">
            <Col lg={6} className="reveal-animate">
              <div className="demo-feature-panel h-100">
                <SectionHeading
                  align="start"
                  eyebrow={getText(divs[1]?.content) || "Platform Preview"}
                  title={
                    divs[2]?.content || "Explore the software before you commit."
                  }
                  text=""
                />
                <div className="demo-feature-grid">
                  {cmsDemoFeatures.map((feature, featureIndex) => (
                    <article className="demo-feature-card" key={featureIndex}>
                      <h3>
                        <FaCheckCircle aria-hidden="true" />
                        <span
                          dangerouslySetInnerHTML={renderHtml(feature.title)}
                        />
                      </h3>
                      <p
                        className="small"
                        dangerouslySetInnerHTML={renderHtml(feature.text)}
                      />
                    </article>
                  ))}
                </div>
              </div>
            </Col>

            <Col lg={6} className="reveal-animate">
              <Form className="demo-form-panel h-100" onSubmit={handleSubmit}>
                <div className="demo-form__heading">
                  <SectionHeading
                    align="start"
                    // eyebrow=
                    title={h2[1]?.content || "Ready to take a look?"}
                    text={
                      p[5]?.content ||
                      "Fill out the form and our team will help you get access to the demo environment. We can also answer questions about setup, pricing, migration, and player management."
                    }
                    renderHtml={renderHtml}
                  />
                </div>
                <Row className="g-3">
                  {formFields.map((field, fieldIndex) => {
                    const cmsLabel = getText(h4[fieldIndex]?.content);
                    const label = cmsLabel || field.fallback;

                    return (
                      <Col xs={12} key={field.type}>
                        <Form.Label>{label}</Form.Label>
                        <Form.Control
                          name={field.name}
                          maxLength={field.maxLength}
                          required
                          type={field.type}
                          placeholder={cmsLabel || field.placeholder}
                        />
                      </Col>
                    );
                  })}
                  {formSecurity.honeypotName ? (
                    <input aria-hidden="true" autoComplete="off" name={formSecurity.honeypotName} tabIndex="-1" type="text" className="d-none" />
                  ) : null}
                  <Col xs={12}>
                    {status ? <Alert variant={status.type}>{status.message}</Alert> : null}
                    <Button
                      className="demo-submit-btn"
                      disabled={submitting || !formSecurity.csrfToken}
                      type="submit"
                      variant="primary-action"
                    >
                      {submitting ? "Sending..." : getText(h4[3]?.content) || "Request Demo"}
                    </Button>
                  </Col>
                </Row>
              </Form>
            </Col>
          </Row>
        </Container>
      </section>
      <CTACasino />
      <ContactInfo />
    </div>
  );
}
