import { createElement } from "react";
import { Button, Col, Container, Row } from "react-bootstrap";
import { FaArrowRight, FaClipboardList, FaComments, FaSeedling } from "react-icons/fa";
import { Link } from "react-router-dom";
import CTASection from "../components/common/CTASection.jsx";
import PageHelmet from "../components/common/PageHelmet.jsx";
import useCmsPage from "../hooks/useCmsPage.js";

import featurebgHero from "../assets/features-hero/ppha-background.jpg";
import featurepphaHero from "../assets/features-hero/ppha-services.png";

const services = [
  { icon: FaClipboardList, title: "Programs", text: "Describe core programs or service lines." },
  { icon: FaComments, title: "Support", text: "Add guidance for visitors who need help." },
  { icon: FaSeedling, title: "Growth", text: "Show upcoming initiatives or strategic goals." },
];

export default function PayPerHead() {
  const { helmet } = useCmsPage("pay-head", {
    defaultHelmet: {
      title: "Pay Per Head Services | PPHA",
      description: "Explore Pay Per Head services, support, and platform tools.",
    },
  });

  return (
    <>
      <PageHelmet helmet={helmet} />

      <section
        className="pay-per-head-hero d-flex align-items-center overflow-hidden position-relative text-center px-3 px-sm-0 pt-5 pb-4 pb-lg-5"
        style={{ "--pay-per-head-hero-bg": `url(${featurebgHero})` }}
      >
        <Container className="pay-per-head-hero__content d-flex flex-column align-items-center position-relative z-1 mt-5">
          <h1 className="mb-3 mb-lg-4">Pay Per Head Services</h1>
          <div className="pay-per-head-hero__image-stage mx-auto mb-4">
            <img
              className="pay-per-head-hero__image d-block w-100 h-auto mx-auto object-fit-contain"
              src={featurepphaHero}
              alt="Pay Per Head sportsbook, horse racing, and casino services"
            />
          </div>
          <Button
            as={Link}
            className="btn-primary-action pay-per-head-hero__cta px-4 px-sm-5"
            to="/sign"
          >
            Get Started Now!
            <FaArrowRight aria-hidden="true" />
          </Button>
        </Container>
      </section>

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

      <CTASection
        title="Ready to grow your sportsbook?"
        text="Get the Pay Per Head tools and support your operation needs."
        buttonText="Get Started"
        buttonTo="/sign"
      />
    </>
  );
}
