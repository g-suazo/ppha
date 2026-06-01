import { Col, Container, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import InternalHeader from "../components/common/InternalHeader.jsx";
import PageHelmet from "../components/common/PageHelmet.jsx";
import useCmsPage from "../hooks/useCmsPage.js";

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
        eyebrow="Demo"
        title="See The Platform In Action"
        text="Use this page for demo details, screenshots, video embeds, or a request form."
      />
      <section className="content-section">
        <Container>
          <Row className="g-4 align-items-center">
            <Col lg={7}>
              <div className="text-panel">
                <h2>Demo Placeholder</h2>
                <p>
                  Add the demo flow here: product highlights, access details, and the
                  next action a visitor should take.
                </p>
              </div>
            </Col>
            <Col lg={5}>
              <Link className="btn btn-primary-action w-100" to="/sign">
                Get Started
              </Link>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
}
