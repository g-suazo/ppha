import { Container } from "react-bootstrap";
import {
  FaBug,
  FaGem,
  FaListUl,
  FaUser,
  FaPlay,
} from "react-icons/fa";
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
        Our platform utilizes <strong>advanced technology</strong> and
        protocols to safeguard your data. This ensures the confidentiality,
        integrity, and uptime of your system, giving you peace of mind.
      </>
    ),
  },
  {
    icon: FaUser,
    image: userImage,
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
    icon: FaPlay,
    image: liveBetImage,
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
    image: reportImage,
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
    image: detectionImage,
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
  return (
    <section className="our-software-section">
      <SectionHeading
        eyebrow="Reliable Technology"
        title="Our Software"
        text="Manage your sportsbook confidently with secure, intuitive tools and real-time operational insights."
      />

      <Container>
        <div className="software-journey">
          <svg
            className="software-journey__path"
            viewBox="0 0 100 1000"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="software-path-gradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ff414f" stopOpacity="0" />
                <stop offset="7%" stopColor="#ff414f" stopOpacity="1" />
                <stop offset="93%" stopColor="#ff414f" stopOpacity="1" />
                <stop offset="100%" stopColor="#ff414f" stopOpacity="0" />
              </linearGradient>
              <filter id="software-path-glow" x="-100%" y="-10%" width="300%" height="120%">
                <feGaussianBlur stdDeviation="2.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <path
              className="software-journey__path-glow"
              d="M50 0 C44 100 56 150 50 250 S44 400 50 500 S56 650 50 750 S44 900 50 1000"
            />
          </svg>

          {softwareFeatures.map((feature, index) => {
            const Icon = feature.icon;
            const side = index % 2 === 0 ? "left" : "right";

            return (
              <article
                className={`software-journey__step software-journey__step--${side}`}
                key={feature.title}
              >
                <div className="software-journey__node" aria-hidden="true">
                  <Icon />
                </div>

                <div className="software-journey__feature">
                  <div className="software-journey__visual">
                    <img src={feature.image} alt={`${feature.title} software interface`} />
                  </div>
                  <div className="software-journey__copy">
                    <h3>{feature.title}</h3>
                    <p>{feature.text}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
