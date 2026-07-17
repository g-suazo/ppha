import { createElement } from "react";
import { Col, Container, Row } from "react-bootstrap";
import {
  FaCheckCircle,
  FaCogs,
  FaHeadset,
  FaLightbulb,
  FaMobileAlt,
  FaShieldAlt,
} from "react-icons/fa";

import PageHelmet from "../components/common/PageHelmet.jsx";
import ReadyCTA from "../components/common/ReadyCTA.jsx";
import InternalHeader from "../components/common/InternalHeader.jsx";
import SectionHeading from "../components/common/SectionHeading.jsx";
import useCmsPage from "../hooks/useCmsPage.js";

// Assets
import dataImage from "../assets/about/three_data.jpg";
import succeedImage from "../assets/about/two_succeed.jpg";
import trustImage from "../assets/about/one_trust.jpg";

export default function About() {
  const { helmet, getBlocks, getText, renderHtml } = useCmsPage("AboutUs", {
    defaultHelmet: {
      title: "About PayPerHeadAgents.com | Pay Per Head Agents",
      description:
        "Learn about PayPerHeadAgents.com, our mission, values, and sportsbook management solutions.",
    },
  });

  const h1 = getBlocks("h1");
  const h2 = getBlocks("h2");
  const h3 = getBlocks("h3");
  const h5 = getBlocks("h5");
  const p = getBlocks("p");
  const divs = getBlocks("div");
  const imgs = getBlocks("img");

  const differentiators = [
    {
      icon: FaHeadset,
      title: h5[0]?.content,
      text: p[2]?.content,
    },
    {
      icon: FaMobileAlt,
      title: h5[1]?.content,
      text: p[3]?.content,
    },
    {
      icon: FaLightbulb,
      title: h5[2]?.content,
      text: p[4]?.content,
    },
  ];

  const coreValues = [
    {
      image: imgs[0]?.src || imgs[0]?.url || trustImage,
      alt: imgs[0]?.alt || "",
      title: h5[3]?.content,
      text: p[5]?.content,
    },
    {
      image: imgs[1]?.src || imgs[1]?.url || succeedImage,
      alt: imgs[1]?.alt || "",
      title: h5[4]?.content,
      text: p[6]?.content,
    },
    {
      image: imgs[2]?.src || imgs[2]?.url || dataImage,
      alt: imgs[2]?.alt || "",
      title: h5[5]?.content,
      text: p[7]?.content,
    },
  ];

  const partnerReasons = [
    {
      icon: FaShieldAlt,
      title: h5[6]?.content,
      text: p[8]?.content,
    },
    {
      icon: FaCogs,
      title: h5[7]?.content,
      text: p[9]?.content,
    },
    {
      icon: FaHeadset,
      title: h5[8]?.content,
      text: p[10]?.content,
    },
  ];

  return (
    <div className="about-page-modern">
      <PageHelmet helmet={helmet} />

      {/* Hero Section */}
      <InternalHeader
        title={getText(h1[0]?.content)}
      />
      {/* Asymmetric Story Section (The "Minimal" look) */}
      <section id="who-we-are" className="story-asymmetric reveal-section">
        <Container>
          <Row className="align-items-center g-5">
            <Col lg={7} className="order-2 order-lg-1">
              <div className="asymmetric-grid">
                <div className="story-block glass-box reveal-animate">
                  <h3
                    className="h4 fw-bold mb-3"
                    dangerouslySetInnerHTML={renderHtml(divs[0]?.content)}
                  />
                  {p[0]?.content && (
                    <p
                      className="text-muted-light"
                      dangerouslySetInnerHTML={renderHtml(p[0].content)}
                    />
                  )}
                </div>
                <div className="story-block glass-box offset-block reveal-animate">
                  <h3
                    className="h4 fw-bold mb-3"
                    dangerouslySetInnerHTML={renderHtml(divs[1]?.content)}
                  />
                  {p[1]?.content && (
                    <p
                      className="text-muted-light"
                      dangerouslySetInnerHTML={renderHtml(p[1].content)}
                    />
                  )}
                </div>
              </div>
            </Col>
            <Col lg={5} className="order-1 order-lg-2">
              <div className="story-intro reveal-animate">
                <h2
                    className="display-5 fw-black mb-4"
                    dangerouslySetInnerHTML={renderHtml(h2[0]?.content)}
                  />
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Next-Gen Standards (Differentiators) */}
      <section className="standards-grid reveal-section py-section">
        <Container>
          <div className="reveal-animate">
            <SectionHeading
              title={h2[1]?.content}
              renderHtml={renderHtml}
            />
          </div>
          <Row className="g-4">
            {differentiators.map((item, idx) => (
              <Col lg={4} key={idx} className="reveal-animate">
                <div className="standard-box h-100">
                  <div className="box-icon-container">
                    {createElement(item.icon, { className: "box-icon" })}
                  </div>
                  <h4
                    className="h5 fw-bold mb-3"
                    dangerouslySetInnerHTML={renderHtml(item.title)}
                  />
                  <p
                    className="text-muted-light mb-0 small"
                    dangerouslySetInnerHTML={renderHtml(item.text)}
                  />
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Principles Section (Core Values - The "Modern Clean" look) */}
      <section className="principles-circle reveal-section py-section bg-surface-alt">
        <Container>
          <div className="reveal-animate">
            <SectionHeading
              title={h2[2]?.content}
              renderHtml={renderHtml}
            />
          </div>
          <Row className="g-5 justify-content-center">
            {coreValues.map((item, idx) => (
              <Col lg={4} md={6} key={idx} className="reveal-animate">
                <div className="principle-card text-center">
                  <div className="principle-img-wrapper">
                    <img src={item.image} alt={item.alt} className="principle-img" />
                    <div className="img-border"></div>
                  </div>
                  <h4
                    className="h5 fw-bold mt-4 mb-3"
                    dangerouslySetInnerHTML={renderHtml(item.title)}
                  />
                  <p
                    className="text-muted-light small mb-0"
                    dangerouslySetInnerHTML={renderHtml(item.text)}
                  />
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Why Partner Section */}
      <section className="partner-reasons reveal-section py-section">
        <Container>
          <div className="reveal-animate">
            <SectionHeading
              title={h2[3]?.content}
              renderHtml={renderHtml}
            />
          </div>
          <Row className="g-4">
            {partnerReasons.map((item, idx) => (
              <Col lg={4} key={idx} className="reveal-animate">
                <div className="partner-box glass-card h-100">
                  <div className="partner-icon-circle">
                    {createElement(item.icon, { className: "partner-icon" })}
                  </div>
                  <h4
                    className="h5 fw-bold mb-3"
                    dangerouslySetInnerHTML={renderHtml(item.title)}
                  />
                  <p
                    className="text-muted-light small mb-0"
                    dangerouslySetInnerHTML={renderHtml(item.text)}
                  />
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Ready to Help CTA */}
      <section className="cta-ready reveal-section py-section">
        <Container>
          <ReadyCTA
            className="ready-cta-modern glass-box reveal-animate"
            title={getText(h3[0]?.content)}
            text={getText(divs[2]?.content)}
          />
        </Container>
      </section>
    </div>
  );
}
