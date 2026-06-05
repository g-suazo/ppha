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
    <>
      <PageHelmet helmet={helmet} />
      <InternalHeader
        eyebrow="Contact"
        title="Get in Touch with Our Support Team"
        text=""
      />

      <section className="content-section">
        <Container>
          <div className="demo-intro accent-copy mx-auto mb-4 mb-lg-5">
            <p>
              At{" "}
              <a
                className="text-reset fw-bold"
                href="https://payperheadagents.com/"
              >
                PayPerHeadAgents.com
              </a>
              , we're here to support you every step of the way. Whether you
              have questions about our services, need technical assistance, or
              simply want to learn more about how we can help you succeed, our
              dedicated support team is ready to assist you.
            </p>
            
          </div>

          <Row className="g-4 align-items-stretch">
            <Col lg={6} className="order-1 order-lg-0">
              <div className="text-panel demo-feature-panel h-100">
                <p className="">
              We offer multiple ways for you to reach us, ensuring you get the
              help you need, when you need it.
            </p>
                <h2 className="accent-title">
                  <span>Contact</span>
                  our support team:
                </h2>
                <div className="demo-feature-grid">
                  {contactOptions.map(({ title, icon: Icon, text }) => (
                    <article className="demo-feature-card" key={title}>
                      <h3>
                        <Icon aria-hidden="true" />
                        <span>{title}</span>
                      </h3>
                      <p className="small">{text}</p>
                    </article>
                  ))}
                </div>
              </div>
            </Col>

            <Col lg={6} className="order-0 order-lg-1">
              <Form className="contact-form demo-form h-100">
                <div className="demo-form__heading text-start">
                  <h2 className="accent-title">
                  Contact Form:
                </h2>
                  <p className="accent-copy">
                    We may collect the following types of personal information
                    when you use our Website or Services:
                  </p>
                </div>
                <Row className="g-3">
                  <Col xs={12}>
                    <Form.Label>Name</Form.Label>
                    <Form.Control type="text" placeholder="Your name" />
                  </Col>
                  <Col xs={12}>
                    <Form.Label>Email</Form.Label>
                    <Form.Control type="email" placeholder="you@example.com" />
                  </Col>
                  <Col xs={12}>
                    <Form.Label>Phone</Form.Label>
                    <Form.Control type="tel" placeholder="Your phone number" />
                  </Col>
                  <Col xs={12}>
                    <Form.Label>Subject</Form.Label>
                    <Form.Control type="text" placeholder="Subject" />
                  </Col>
                  <Col xs={12}>
                    <Form.Label>Message</Form.Label>
                    <Form.Control
                      as="textarea"
                      placeholder="How can we help?"
                      rows={5}
                    />
                  </Col>
                  <Col xs={12}>
                    <Button
                      className="btn-primary-action demo-form__button"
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
    </>
  );
}
