import { Button, Col, Container, Form, Row } from "react-bootstrap";
import ContactInfoSection from "../components/common/ContactInfoSection.jsx";
import InternalHeader from "../components/common/InternalHeader.jsx";
import PageHelmet from "../components/common/PageHelmet.jsx";
import useCmsPage from "../hooks/useCmsPage.js";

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
        title="Get In Touch"
        text="Replace this placeholder with the preferred contact workflow."
      />
      <ContactInfoSection />
      <section className="content-section">
        <Container>
          <Row className="g-4">
            <Col lg={8} className="mx-auto">
              <Form className="contact-form">
                <Row className="g-3">
                  <Col md={6}>
                    <Form.Label>Name</Form.Label>
                    <Form.Control type="text" placeholder="Your name" />
                  </Col>
                  <Col md={6}>
                    <Form.Label>Email</Form.Label>
                    <Form.Control type="email" placeholder="you@example.com" />
                  </Col>
                  <Col xs={12}>
                    <Form.Label>Message</Form.Label>
                    <Form.Control as="textarea" rows={5} placeholder="How can we help?" />
                  </Col>
                  <Col xs={12}>
                    <Button className="btn-primary-action" type="button">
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
