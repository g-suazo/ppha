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
import HomeVid from "../../assets/video/ppha_video_home.mp4";

const advantages = [
  {
    icon: <FaDollarSign />,
    title: "Pay Per Head Pricing",
    text: "Forget big upfront costs. You only pay for active users, making it a great fit for both beginners and established bookies. This lets you try things out and expand your business without breaking the bank.",
  },
  {
    icon: <FaRocket />,
    title: "Same Day Setup",
    text: "Get started quickly. Our platform provides you with the tools used by major sportsbooks within minutes, allowing you to launch your business and start accepting bets right away.",
  },
  {
    icon: <FaHeadset />,
    title: "Reliable Customer Support",
    text: "Our knowledgeable support team is available to assist you with any questions or problems you may encounter. We're here to help your operations run smoothly.",
  },
  {
    icon: <FaUserTie />,
    title: "Dedicated Account Manager",
    text: "Upgrade to a dedicated Account Manager who provides expert advice on player profiles and betting trends. Contact them for personalized support via email, phone, or chat.",
  },
  {
    icon: <FaChartLine />,
    title: "Risk Management",
    text: "Minimize risk and maximize profits with our line management expertise. Our professional guidance helps you set and adjust betting lines with confidence.",
  },
  {
    icon: <FaGlobeAmericas />,
    title: "Multilingual Support",
    text: "Communicate clearly and effectively with our multilingual staff. We offer support in Spanish, English, Vietnamese, and Chinese.",
  },
];

export default function MainAdvantages() {
  const [openAdvantage, setOpenAdvantage] = useState(null);
  const [selectedAdvantage, setSelectedAdvantage] = useState(advantages[0].title);
  const activeAdvantage =
    advantages.find((item) => item.title === selectedAdvantage) ?? advantages[0];

  return (
    <section className="main-advantages-section">
      <SectionHeading
        eyebrow="Main"
        title="Advantages for Bookies"
        text="Grow Your Business Efficiently"
      />

      <Container fluid className="position-relative">
        <Row className="g-4 justify-content-center mt-5 mx-lg-5">
          <Col xs={12} md={6} lg={4} className="order-1 order-lg-0">
            <div className="main-advantages-video">
              <video autoPlay loop muted playsInline preload="metadata" className="img-fluid">
                <source src={HomeVid} type="video/mp4" />
              </video>
            </div>
          </Col>

          <Col xs={12} md={12} lg={8} className="main-advantages-content order-0 order-lg-1">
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
                      <Card.Title>{item.title}</Card.Title>
                    </CardHeader>
                    <Card.Body>
                      <Card.Text>{item.text}</Card.Text>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>

            <div className="main-advantages-detail" aria-live="polite">
              <span>{activeAdvantage.title}</span>
              <p>{activeAdvantage.text}</p>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
