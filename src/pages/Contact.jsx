import { createElement } from "react";
import { Button, Col, Container, Form, Row } from "react-bootstrap";
import {
  MdChatBubbleOutline,
  MdEditDocument,
  MdMailOutline,
  MdPhoneIphone,
} from "react-icons/md";
import InternalHeader from "../components/common/InternalHeader.jsx";
import PageHelmet from "../components/common/PageHelmet.jsx";
import useCmsPage from "../hooks/useCmsPage.js";

const contactOptions = [
  {
    title: "Live Chat",
    icon: MdChatBubbleOutline,
    text: "Get immediate assistance through our live chat feature available on our website. Simply click the chat icon to connect with a friendly support agent.",
  },
  {
    title: "Email",
    icon: MdMailOutline,
    text: "For detailed inquiries, support requests, or to request additional information, feel free to send us an email at support@payperheadagents.com.",
  },
  {
    title: "Phone",
    icon: MdPhoneIphone,
    text: "Speak directly with a member of our support team by calling our toll-free number: 1-888-774-2238.",
  },
  {
    title: "Contact Form",
    icon: MdEditDocument,
    text: "Leave us a message using the form, and a member of our team will respond promptly.",
  },
];

export default function Contact() {
  const { helmet } = useCmsPage("contact", {
    defaultHelmet: {
      title: "Contact | PPHA",
      description: "Contact PPHA.",
    },
  });

  return (
    <div className="contact-page">
      <PageHelmet helmet={helmet} />
      <InternalHeader
        eyebrow="Contact"
        title="Get in Touch with Our Support Team"
        text="Reach the people behind the platform for support, sales questions, and setup guidance."
      />

      <section className="content-section">
        <Container>
          <div className="contact-intro-block">
            <div className="contact-accent-line"></div>
            <p className="contact-intro-text">
              At{" "}
              <strong>PayPerHeadAgents.com</strong>, we're here to support you every step of the way. Whether you
              have questions about our services, need technical assistance, or
              simply want to learn more about how we can help you succeed, our
              dedicated support team is ready to assist you.
            </p>
          </div>

          <Row className="g-5 align-items-stretch">
            <Col lg={6}>
              <div className="contact-info-panel h-100">
                <span className="contact-kicker">Support Channels</span>
                <h2 className="contact-section-title">
                  <span>Contact</span> our support team.
                </h2>
                <p className="contact-panel-copy">
                  We offer multiple ways for you to reach us, ensuring you get the
                  help you need, when you need it.
                </p>
                <div className="contact-grid">
                  {contactOptions.map(({ title, icon, text }) => (
                    <article className="contact-card" key={title}>
                      <div className="contact-card__header">
                        {createElement(icon, {
                          className: "contact-card__icon",
                          "aria-hidden": true,
                        })}
                        <h3>{title}</h3>
                      </div>
                      <p>{text}</p>
                    </article>
                  ))}
                </div>
              </div>
            </Col>

            <Col lg={6}>
              <Form className="contact-form-premium h-100">
                <div className="contact-form__header">
                  <span className="contact-kicker">Send a Message</span>
                  <h2 className="contact-section-title">
                    <span>Tell</span> us what you need.
                  </h2>
                  <div className="contact-accent-line sm"></div>
                  <p>
                    Share your question and our team will respond with the right
                    next step, whether you need platform support, pricing details,
                    or help getting started.
                  </p>
                </div>
                <Row className="g-3">
                  <Col md={12}>
                    <Form.Group>
                      <Form.Label>Name</Form.Label>
                      <Form.Control type="text" placeholder="Your name" />
                    </Form.Group>
                  </Col>
                  <Col md={12}>
                    <Form.Group>
                      <Form.Label>Email</Form.Label>
                      <Form.Control type="email" placeholder="you@example.com" />
                    </Form.Group>
                  </Col>
                  <Col md={12}>
                    <Form.Group>
                      <Form.Label>Phone</Form.Label>
                      <Form.Control type="tel" placeholder="Your phone number" />
                    </Form.Group>
                  </Col>
                  <Col md={12}>
                    <Form.Group>
                      <Form.Label>Subject</Form.Label>
                      <Form.Control type="text" placeholder="Subject" />
                    </Form.Group>
                  </Col>
                  <Col md={12}>
                    <Form.Group>
                      <Form.Label>Message</Form.Label>
                      <Form.Control
                        as="textarea"
                        placeholder="How can we help?"
                        rows={5}
                      />
                    </Form.Group>
                  </Col>
                  <Col xs={12}>
                    <Button
                      className="btn-primary-action contact-submit-btn"
                      type="button"
                    >
                      Send Message
                    </Button>
                  </Col>
                </Row>
              </Form>
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  );
}
