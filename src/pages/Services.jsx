import { createElement } from "react";
import { Col, Container, Row } from "react-bootstrap";
import { FaClipboardList, FaComments, FaSeedling } from "react-icons/fa";
import CTASection from "../components/common/CTASection.jsx";
import InternalHeader from "../components/common/InternalHeader.jsx";
import PageHelmet from "../components/common/PageHelmet.jsx";
import useCmsPage from "../hooks/useCmsPage.js";

const services = [
  { icon: FaClipboardList, title: "Programs", text: "Describe core programs or service lines." },
  { icon: FaComments, title: "Support", text: "Add guidance for visitors who need help." },
  { icon: FaSeedling, title: "Growth", text: "Show upcoming initiatives or strategic goals." },
];

export default function Services() {
  const { helmet } = useCmsPage("services", {
    defaultHelmet: {
      title: "Services | PPHA",
      description: "PPHA services and programs.",
    },
  });

  return (
    <>
      <PageHelmet helmet={helmet} />
      <InternalHeader
        eyebrow="Services"
        title="Programs and Services"
        text="A placeholder page for the organization offerings."
      />
      <section className="content-section">
        <Container>
          <Row className="g-4">
            {services.map(({ icon: Icon, title, text }) => (
              <Col md={4} key={title}>
                <article className="feature-card">
                  {createElement(Icon, { "aria-hidden": true })}
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              </Col>
            ))}
          </Row>
        </Container>
      </section>
      <CTASection title="Need a custom section?" text="This starter is ready for additional route-specific components." />
    </>
  );
}
