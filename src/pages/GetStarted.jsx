import { Button, Col, Container, Form, Row } from "react-bootstrap";
import InternalHeader from "../components/common/InternalHeader.jsx";
import PageHelmet from "../components/common/PageHelmet.jsx";
import useCmsPage from "../hooks/useCmsPage.js";

export default function GetStarted() {
  const { helmet } = useCmsPage("sign", {
    defaultHelmet: {
      title: "Get Started | PPHA",
      description: "Start with PayPerHead Agents.",
    },
  });

  return (
    <>
      <PageHelmet helmet={helmet} />
      <InternalHeader
        eyebrow="Get Started"
        title="Start With PayPerHead Agents"
        text="A starter conversion page for signups, lead capture, or onboarding."
      />
      <section className="content-section">
        <Container>
          <Row className="g-4">
            <Col lg={5}>
              <div className="text-panel">
                <h2>Next Step</h2>
                <p>
                  Replace this with the real signup process, sales copy, or embedded
                  lead form for the website.
                </p>
              </div>
            </Col>
            <Col lg={7}>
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
                    <Form.Control as="textarea" rows={4} placeholder="Tell us what you need" />
                  </Col>
                  <Col xs={12}>
                    <Button className="btn-primary-action" type="button">
                      Submit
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
