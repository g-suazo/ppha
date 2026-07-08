import { useState } from "react";
import { Container } from "react-bootstrap";
import { FaBug, FaListUl, FaPlay, FaUser } from "react-icons/fa";
import { SiAdguard } from "react-icons/si";
import detectionImage from "../../assets/software/detection.png";
import liveBetImage from "../../assets/software/live-bet.png";
import reportImage from "../../assets/software/report.png";
import securityImage from "../../assets/software/security.png";
import userImage from "../../assets/software/user.png";
import SectionHeading from "../common/SectionHeading.jsx";

const softwareFeatures = [
  {
    icon: SiAdguard,
    image: securityImage,
    title: "Security",
    text: (
      <>
        Our platform utilizes <strong>advanced technology</strong> and protocols
        to safeguard your data. This ensures the confidentiality, integrity, and
        uptime of your system, giving you peace of mind.
      </>
    ),
  },
  {
    icon: FaUser,
    image: userImage,
    title: "User-Friendly interface",
    text: (
      <>
        Designed with both beginners and experienced bookmakers in mind, our
        user interface is straightforward and easy to navigate. Manage your
        sportsbook effortlessly with our streamlined platform.
      </>
    ),
  },
  {
    icon: FaPlay,
    image: liveBetImage,
    title: "Live Betting",
    text: (
      <>
        Keep your clients engaged with real-time betting opportunities. Live
        wagering allows players to place bets as the action unfolds, increasing
        their excitement and your revenue.
      </>
    ),
  },
  {
    icon: FaListUl,
    image: reportImage,
    title: "Real-Time Reporting",
    text: (
      <>
        Gain valuable insights with our comprehensive real-time reporting tools.
        Analyze key metrics to optimize your operations, identify betting
        trends, and make data-driven decisions to maximize profits.
      </>
    ),
  },
  {
    icon: FaBug,
    image: detectionImage,
    title: "Threat Detection",
    text: (
      <>
        Our systems constantly monitor for and mitigate potential threats before
        they disrupt your business. We remain vigilant in safeguarding your
        operations.
      </>
    ),
  },
];

export default function OurSoftware() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeFeature = softwareFeatures[activeIndex];

  return (
    <section className="our-software-section">
      <SectionHeading
        eyebrow=""
        title="Our Software"
        text="Reliable Technology for Smooth Management"
      />

      <Container>
        <div className="software-showcase">
          <div
            className="software-showcase__tabs"
            role="tablist"
            aria-label="Software features"
          >
            {softwareFeatures.map((feature, index) => {
              const Icon = feature.icon;
              const isActive = index === activeIndex;

              return (
                <button
                  aria-controls="software-feature-panel"
                  aria-selected={isActive}
                  className={`software-showcase__tab${isActive ? " is-active" : ""}`}
                  key={feature.title}
                  onClick={() => setActiveIndex(index)}
                  role="tab"
                  type="button"
                >
                  <Icon aria-hidden="true" />
                  <span>{feature.title}</span>
                </button>
              );
            })}
          </div>

          <article
            className="software-showcase__panel"
            id="software-feature-panel"
            key={activeFeature.title}
            role="tabpanel"
          >
            <div className="software-showcase__media">
              <img
                src={activeFeature.image}
                alt={`${activeFeature.title} software interface`}
              />
            </div>

            <div className="software-showcase__content">
              <h3>{activeFeature.title}</h3>
              <p>{activeFeature.text}</p>
            </div>
          </article>
        </div>
      </Container>
    </section>
  );
}
