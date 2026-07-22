import { Container, Row, Col, Card } from "react-bootstrap";
import {
  FaFootballBall,
  FaPhoneAlt,
  FaCog,
  FaLock,
  FaHeadset,
} from "react-icons/fa";
import { GiCardAceHearts, GiHorseHead } from "react-icons/gi";
import SectionHeading from "../common/SectionHeading.jsx";

export default function ServiceHighlights({ cms }) {
  const h2 = cms?.getBlocks?.("h2") || [];
  const h5 = cms?.getBlocks?.("h5") || [];
  const p = cms?.getBlocks?.("p") || [];
  const divs = cms?.getBlocks?.("div") || [];

  const icons = [
    <FaFootballBall key="sportsbook" />,
    <GiCardAceHearts key="casino" />,
    <GiHorseHead key="racebook" />,
    <FaPhoneAlt key="call-center" />,
    <FaCog key="reporting" />,
    <FaLock key="security" />,
    <FaHeadset key="support" />,
  ];

  const highlights = icons
    .map((icon, index) => ({
      icon,
      title: h5[index + 5]?.content || "",
      text: p[index + 6]?.content || "",
      featured: index === 0,
    }))
    .filter((item) => item.title || item.text);

  return (
    <section className="service-highlights py-5 reveal-section reveal-animate">
      <Container fluid className="py-lg-5">
        <SectionHeading
          eyebrow={divs[4]?.content || ""}
          title={h2[2]?.content || ""}
          text="Everything your bookie operation needs to manage players, expand markets, and run with confidence."
        />

        <Row className="g-4 justify-content-center">
          {highlights.map((item) => (
            <Col xs={12} md={6} lg={3} key={item.title}>
              <Card
                className={`service-card h-100 border-0 ${
                  item.featured ? "service-card" : ""
                }`}
              >
                <Card.Body className="p-4 p-lg-3">
                  <div className="service-card__icon mb-2">{item.icon}</div>

                  <Card.Title as="h3" className="fw-bold mb-2">
                    {item.title}
                  </Card.Title>

                  <Card.Text>{item.text}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}
