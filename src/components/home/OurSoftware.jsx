import { useState } from "react";
import { Col, Container, Row } from "react-bootstrap";
import {
  FaBug,
  FaGem,
  FaListUl,
  FaUser,
} from "react-icons/fa";
import { SiAdguard } from "react-icons/si";
import softwareVideo from "../../assets/ppha_video_home-Update.mp4";
import SectionHeading from "../common/SectionHeading.jsx";

const softwareFeatures = [
  {
    icon: SiAdguard,
    title: "Security",
    text: (
      <>
        Our platform utilizes <strong>advanced technology</strong> and
        protocols to safeguard your data. This ensures the confidentiality,
        integrity, and uptime of your system, giving you peace of mind.
      </>
    ),
  },
  {
    icon: FaUser,
    title: "User-Friendly interface",
    text: (
      <>
        <strong>Designed with both beginners and experienced</strong>{" "}
        bookmakers in mind, our user interface is straightforward and easy to
        navigate. Manage your sportsbook effortlessly with our streamlined
        platform.
      </>
    ),
  },
  {
    icon: FaGem,
    title: "Live Betting",
    text: (
      <>
        <strong>Keep your clients engaged</strong> with real-time betting
        opportunities. Live wagering allows players to place bets as the action
        unfolds, increasing their excitement and your revenue.
      </>
    ),
  },
  {
    icon: FaListUl,
    title: "Real-Time Reporting",
    text: (
      <>
        <strong>Gain valuable insights</strong> with our comprehensive real-time
        reporting tools. Analyze key metrics to optimize your operations,
        identify betting trends, and make data-driven decisions to maximize
        profits.
      </>
    ),
  },
  {
    icon: FaBug,
    title: "Threat Detection",
    text: (
      <>
        <strong>Our systems constantly monitor</strong> for and mitigate
        potential threats before they disrupt your business. We remain vigilant
        in safeguarding your operations.
      </>
    ),
  },
];

export default function OurSoftware() {
  const [activeFeature, setActiveFeature] = useState(softwareFeatures[0]);

  return (
    <section className="our-software-section">
      <SectionHeading
        eyebrow="Our Software"
        title="Reliable Technology"
        text=" for Smooth Management"
      />

      <Container>
        <Row className="g-5 align-items-center justify-content-center mt-4">
          <Col xs={12} lg={6}>
            <div className="software-video-frame">
              <video
                className="img-fluid"
                autoPlay
                loop
                muted
                playsInline
                disableRemotePlayback
                src={softwareVideo}
                aria-label="PPHA software preview"
              />
            </div>
          </Col>

          <Col xs={12} lg={6}>
            <div className="software-feature-list">
              {softwareFeatures.map((feature) => {
                const Icon = feature.icon;
                const isActive = activeFeature.title === feature.title;

                return (
                  <button
                    className={[
                      "software-feature-button",
                      isActive ? "active" : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                    type="button"
                    key={feature.title}
                    onMouseEnter={() => setActiveFeature(feature)}
                    onFocus={() => setActiveFeature(feature)}
                    onClick={() => setActiveFeature(feature)}
                    aria-pressed={isActive}
                  >
                    <span className="software-feature-icon">
                      <Icon aria-hidden="true" />
                    </span>
                    <span className="software-feature-copy">
                      <span className="software-feature-title">
                        {feature.title}
                      </span>
                      <span className="software-feature-description">
                        {feature.text}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
