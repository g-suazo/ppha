import { createElement, useEffect, useState } from "react";
import { Alert, Button, Col, Container, Form, Row } from "react-bootstrap";
import {
  MdChatBubbleOutline,
  MdMailOutline,
  MdPhoneIphone,
} from "react-icons/md";
import InternalHeader from "../../components/common/InternalHeader.jsx";
import PageHelmet from "../../components/common/PageHelmet.jsx";
import SectionHeading from "../../components/common/SectionHeading.jsx";
import useCmsPage from "../../hooks/useCmsPage.js";
import { prepareForm, submitForm } from "../../api/submitForm.js";

export default function Contact() {
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null);
  const [formSecurity, setFormSecurity] = useState({ csrfToken: "", honeypotName: "" });

  useEffect(() => {
    prepareForm("contact").then(setFormSecurity).catch(() => {
      setStatus({
        type: "danger",
        message: "The contact form could not be initialized. Please refresh the page and try again.",
      });
    });
  }, []);
  const { getBlocks, getText, helmet, renderHtml } = useCmsPage("ContactUs", {
    defaultHelmet: {
      title: "Contact | Pay Per Head Agents",
      description: "Contact Pay Per Head Agents.",
    },
  });

  const divs = getBlocks("div");
  const h1 = getBlocks("h1");
  const h2 = getBlocks("h2");
  const h4 = getBlocks("h4");
  const h5 = getBlocks("h5");
  const p = getBlocks("p");

  const contactOptions = [
    {
      title: h5[0]?.content,
      icon: MdChatBubbleOutline,
      text: p[2]?.content,
      onClick: () => window.Tawk_API?.maximize?.(),
      label: "Open live chat",
    },
    {
      title: h5[1]?.content,
      icon: MdMailOutline,
      text: p[3]?.content,
      href: "mailto:support@payperheadagents.com",
      label: "Email support@payperheadagents.com",
    },
    {
      title: h5[2]?.content,
      icon: MdPhoneIphone,
      text: p[4]?.content,
      href: "tel:+18887742238",
      label: "Call 1-888-774-2238",
    },
  ];

  const formFields = [
    { label: h4[0]?.content, name: "name", type: "text", autoComplete: "name", maxLength: 100, required: true },
    { label: h4[1]?.content, name: "email", type: "email", autoComplete: "email", maxLength: 254, required: true },
    { label: h4[2]?.content, name: "phone", type: "tel", autoComplete: "tel", maxLength: 30 },
    { label: h4[3]?.content, name: "subject", type: "text", maxLength: 150 },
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
      await submitForm("contact", values, formSecurity.csrfToken);
      form.reset();
      setFormSecurity({ csrfToken: "", honeypotName: "" });
      prepareForm("contact").then(setFormSecurity).catch(() => {});
      setStatus({ type: "success", message: "Thank you. Your message was sent successfully." });
    } catch (error) {
      setStatus({ type: "danger", message: error.message });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="contact-page">
      <PageHelmet helmet={helmet} />
      <InternalHeader
        eyebrow={getText(divs[0]?.content) || "Contact"}
        title={getText(h1[0]?.content) || "Get in Touch with Our Support Team"}
        text={getText(divs[1]?.content)}
      />

      <section className="reveal-section">
        <Container>
          <div className="mt-5 reveal-animate">
            <p
              className="accent-copy mb-5"
              dangerouslySetInnerHTML={renderHtml(p[0]?.content)}
            />
          </div>

          <div className="contact-info-panel reveal-animate">
            <SectionHeading
              title={h2[0]?.content}
              text={p[1]?.content}
              renderHtml={renderHtml}
            />
            <div className="contact-grid">
              {contactOptions.map(({ title, icon, text, href, onClick, label }) => {
                const content = (
                  <>
                  <div className="contact-card__header">
                    {createElement(icon, {
                      className: "contact-card__icon",
                      "aria-hidden": true,
                    })}
                    <h3 dangerouslySetInnerHTML={renderHtml(title)} />
                  </div>
                  <p dangerouslySetInnerHTML={renderHtml(text)} />
                  </>
                );

                return href ? (
                  <a aria-label={label} className="contact-card" href={href} key={title}>
                    {content}
                  </a>
                ) : (
                  <button
                    aria-label={label}
                    className="contact-card"
                    key={title}
                    onClick={onClick}
                    type="button"
                  >
                    {content}
                  </button>
                );
              })}
            </div>
          </div>

          <Form className="contact-form-premium" onSubmit={handleSubmit}>
            <div className="contact-form__header">
              <SectionHeading
                title={h2[1]?.content}
                text={p[5]?.content}
                renderHtml={renderHtml}
              />
            </div>
            <Row className="g-3 justify-content-center">
              {formFields.map(({ label, ...controlProps }, index) => (
                <Col md={12} lg={9} key={index}>
                  <Form.Group>
                    <Form.Label>{getText(label)}</Form.Label>
                    <Form.Control
                      {...controlProps}
                      placeholder={getText(label)}
                    />
                  </Form.Group>
                </Col>
              ))}
              <Col md={12} lg={9}>
                <Form.Group>
                  <Form.Label>{getText(h4[4]?.content)}</Form.Label>
                  <Form.Control
                    as="textarea"
                    name="message"
                    maxLength={2000}
                    placeholder={getText(h4[4]?.content)}
                    required
                    rows={5}
                  />
                </Form.Group>
              </Col>
              {formSecurity.honeypotName ? (
                <input aria-hidden="true" autoComplete="off" name={formSecurity.honeypotName} tabIndex="-1" type="text" className="d-none" />
              ) : null}
              <Col xs={12} className="mb-5">
                {status ? <Alert variant={status.type}>{status.message}</Alert> : null}
                <Button
                  className="contact-submit-btn"
                  disabled={submitting || !formSecurity.csrfToken}
                  type="submit"
                  variant="primary-action"
                >
                  {submitting ? "Sending..." : getText(h4[5]?.content) || "Submit"}
                </Button>
              </Col>
            </Row>
          </Form>
        </Container>
      </section>
    </div>
  );
}
