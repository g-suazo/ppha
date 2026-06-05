import { Button, Col, Container, Form, Row } from "react-bootstrap";
import { FaCheckCircle } from "react-icons/fa";
import InternalHeader from "../components/common/InternalHeader.jsx";
import CTACasino from "../components/common/CTACasino.jsx";
import ContactInfoSection from "../components/common/ContactInfoSection.jsx";
import PageHelmet from "../components/common/PageHelmet.jsx";
import useCmsPage from "../hooks/useCmsPage.js";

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
  const { helmet } = useCmsPage("demo", {
    defaultHelmet: {
      title: "Demo | PPHA",
      description: "Request a PPHA demo.",
    },
  });

  return (
    <>
      <PageHelmet helmet={helmet} />
      <InternalHeader
        eyebrow="See How PayPerHeadAgents Can Work for You:"
        title="Request a Free Demo"
        text=""
      />
      <section className="content-section">
        <Container>
          <div className="demo-intro accent-copy mx-auto mb-4 mb-lg-5 order-1 order-lg-0">
            <p>
              Take control of your sportsbook with a free,{" "}
              <strong>
                self-guided demo of the PayPerHeadAgents platform.
              </strong>{" "}
              We've designed this demo specifically for bookmakers, letting you
              explore the features and functionality at your own pace to see if
              it's a good fit for your business.
            </p>
          </div>
          <Row className="g-4 align-items-stretch order-0 order-lg-1">
            <Col lg={6} className="order-1 order-lg-0">
              <div className="text-panel demo-feature-panel h-100">
                <h2 className="accent-title">
                  <span>Explore the ins and outs</span>
                  of our software:
                </h2>
                <div className="demo-feature-grid">
                  {demoFeatures.map((feature) => (
                    <article className="demo-feature-card" key={feature.title}>
                      <h3>
                        <FaCheckCircle aria-hidden="true" />
                        <span>{feature.title}</span>
                      </h3>
                      <p className="small">{feature.text}</p>
                    </article>
                  ))}
                </div>
              </div>
            </Col>
            <Col lg={6} className="order-0 order-lg-1">
              <Form className="contact-form demo-form h-100">
                <div className="demo-form__heading text-start">
                  <h2 className="accent-title">
                    <span>Ready</span>to Take a Look?
                  </h2>
                  <p className="accent-copy">
                    Requesting a demo is quick and easy. Simply fill out the
                    form below, and you'll receive immediate access to explore
                    the platform firsthand. Our team is also available to answer
                    any questions you may have.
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
                    <Button
                      className="btn-primary-action demo-form__button"
                      type="button"
                    >
                      Request Demo
                    </Button>
                  </Col>
                </Row>
              </Form>
            </Col>
          </Row>
        </Container>
      </section>
      <CTACasino />
      <ContactInfoSection />
    </>
  );
}
