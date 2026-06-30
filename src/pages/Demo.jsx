import { Button, Col, Container, Form, Row } from "react-bootstrap";
import { FaCheckCircle } from "react-icons/fa";
import InternalHeader from "../components/common/InternalHeader.jsx";
import CTACasino from "../components/common/CTACasino.jsx";
import ContactInfo from "../components/common/ContactInfo.jsx";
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
      description: "Request a PPHA demo."
    },
  });

  return (
    <div className="demo-page">
      <PageHelmet helmet={helmet} />
      <InternalHeader
        eyebrow="See How PayPerHeadAgents Can Work for You:"
        title="Request a Free Demo"
        text="Preview the platform, workflows, and support model built for sportsbook operators."
      />
      <section className="content-section">
        <Container>
          <div className="demo-intro-block">
            <div className="demo-accent-line"></div>
            <p className="demo-intro-text">
              Take control of your sportsbook with a free,{" "}
              <strong>self-guided demo of the PayPerHeadAgents platform.</strong>{" "}
              Explore the features and functionality at your own pace, then decide
              whether it fits the way you manage players, lines, limits, and reports.
            </p>
          </div>

          <Row className="g-5 align-items-stretch">
            <Col lg={6}>
              <div className="demo-feature-panel h-100">
                <span className="demo-kicker">Platform Preview</span>
                <h2 className="demo-section-title">
                  <span>Explore</span> the software before you commit.
                </h2>
                <p className="demo-panel-copy">
                  See the operator experience from the inside: account controls,
                  sportsbook tools, reporting, and the support workflows that keep
                  day-to-day operations moving.
                </p>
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

            <Col lg={6}>
              <Form className="demo-form-panel h-100">
                <div className="demo-form__heading">
                  <span className="demo-kicker">Demo Access</span>
                  <h2 className="demo-section-title">
                    <span>Ready</span> to take a look?
                  </h2>
                  <div className="demo-accent-line sm"></div>
                  <p>
                    Fill out the form and our team will help you get access to the
                    demo environment. We can also answer questions about setup,
                    pricing, migration, and player management.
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
                      className="btn-primary-action demo-submit-btn"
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
      <ContactInfo />
    </div>
  );
}
