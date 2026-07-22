import { useState } from "react";
import { Container, Row, Col, Card, CardHeader } from "react-bootstrap";
import {
  FaDollarSign,
  FaRocket,
  FaHeadset,
  FaUserTie,
  FaGlobeAmericas,
  FaChartLine,
} from "react-icons/fa";
import SectionHeading from "../common/SectionHeading.jsx";
import HomeVid from "../../assets/video/ppha_video_home.webm";

export default function MainAdvantages({ cms }) {
  const h2 = cms?.getBlocks?.("h2") || [];
  const h5 = cms?.getBlocks?.("h5") || [];
  const h6 = cms?.getBlocks?.("h6") || [];
  const p = cms?.getBlocks?.("p") || [];
  const divs = cms?.getBlocks?.("div") || [];
  const videos = cms?.getBlocks?.("video") || [];
  const videoSrc = cms?.getMediaSrc?.(videos[0], HomeVid) || HomeVid;

  const defaultAdvantages = [
  {
    icon: <FaDollarSign />,
    title: h5[0]?.content || "Pay Per Head Pricing",
    text: p[0]?.content || "Forget big upfront costs. You only pay for active users, making it a great fit for both beginners and established bookies. This lets you try things out and expand your business without breaking the bank.",
  },
  {
    icon: <FaRocket />,
    title: h5[1]?.content || "Same Day Setup",
    text: p[1]?.content || "Get started quickly. Our platform provides you with the tools used by major sportsbooks within minutes, allowing you to launch your business and start accepting bets right away.",
  },
  {
    icon: <FaHeadset />,
    title: h5[2]?.content || "Reliable Customer Support",
    text: p[2]?.content || "Our knowledgeable support team is available to assist you with any questions or problems you may encounter. We're here to help your operations run smoothly.",
  },
  {
    icon: <FaUserTie />,
    title: h5[3]?.content || "Dedicated Account Manager",
    text: p[3]?.content || "Upgrade to a dedicated Account Manager who provides expert advice on player profiles and betting trends. Contact them for personalized support via email, phone, or chat.",
  },
  {
    icon: <FaChartLine />,
    title: h5[4]?.content || "Risk Management",
    text: p[4]?.content || "Minimize risk and maximize profits with our line management expertise. Our professional guidance helps you set and adjust betting lines with confidence.",
  },
  {
    icon: <FaGlobeAmericas />,
    title: h5[5]?.content || "Multilingual Support",
    text: p[5]?.content || "Communicate clearly and effectively with our multilingual staff. We offer support in Spanish, English, Vietnamese, and Chinese.",
  },
];

  const advantages = defaultAdvantages.map((item, index) => ({
    ...item,
    title: h5[index]?.content || item.title,
    text: p[index]?.content || item.text,
  }));
  const [openAdvantage, setOpenAdvantage] = useState(null);
  const [selectedAdvantage, setSelectedAdvantage] = useState(
    defaultAdvantages[0].title,
  );
  const activeAdvantage =
    advantages.find((item) => item.title === selectedAdvantage) ?? advantages[0];

  return (
    <section className="main-advantages-section reveal-section reveal-animate">
      <SectionHeading
        eyebrow={divs[0]?.content || "Main"}
        title={h2[0]?.content || "Advantages for Bookies"}
        text={h6[0]?.content || "Grow Your Business Efficiently"}
        renderHtml={cms?.renderHtml}
      />

      <Container fluid className="position-relative">
        <Row className="g-4 justify-content-center mt-5 mx-lg-5">
          <Col xs={12} md={6} lg={4} className="order-1 order-lg-0 reveal-animate">
            <div className="main-advantages-video">
              <video autoPlay loop muted playsInline preload="metadata" className="img-fluid">
                <source src={videoSrc} />
              </video>
            </div>
          </Col>

          <Col xs={12} md={12} lg={8} className="main-advantages-content order-0 order-lg-1 reveal-animate">
            <Row className="g-3 g-xl-4">
              {advantages.map((item) => (
                <Col xs={12} md={6} lg={6} key={item.title}>
                  <Card
                    aria-expanded={openAdvantage === item.title}
                    className={`advantage-card h-100${openAdvantage === item.title ? " is-open" : ""}${selectedAdvantage === item.title ? " is-selected" : ""}`}
                    onClick={() => {
                      setSelectedAdvantage(item.title);
                      setOpenAdvantage((currentAdvantage) =>
                        currentAdvantage === item.title ? null : item.title,
                      );
                    }}
                    onFocus={() => setSelectedAdvantage(item.title)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        setSelectedAdvantage(item.title);
                        setOpenAdvantage((currentAdvantage) =>
                          currentAdvantage === item.title ? null : item.title,
                        );
                      }
                    }}
                    onMouseEnter={() => setSelectedAdvantage(item.title)}
                    role="button"
                    tabIndex={0}
                  >
                    <CardHeader className="d-inline-flex align-items-center">
                      <div className="advantage-icon me-3">{item.icon}</div>
                      <Card.Title
                        dangerouslySetInnerHTML={cms.renderHtml(item.title)}
                      />
                    </CardHeader>
                    <Card.Body>
                      <Card.Text
                        dangerouslySetInnerHTML={cms.renderHtml(item.text)}
                      />
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>

            <div className="main-advantages-detail" aria-live="polite">
              <span
                dangerouslySetInnerHTML={cms.renderHtml(activeAdvantage.title)}
              />
              <p
                dangerouslySetInnerHTML={cms.renderHtml(activeAdvantage.text)}
              />
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
