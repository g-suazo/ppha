import { useState } from "react";
import { Container } from "react-bootstrap";
import { FaBug, FaListUl, FaPlay, FaUser } from "react-icons/fa";
import { SiAdguard } from "react-icons/si";
import detectionImage from "../../assets/software/Monitor.jpg";
import liveBetImage from "../../assets/software/live-bet.jpg";
import reportImage from "../../assets/software/analyst.jpg";
import userImage from "../../assets/software/interface.jpg";
import securityImg from "../../assets/software/cybersecurity.jpg";
import SectionHeading from "../common/SectionHeading.jsx";

function getImageSrc(image, fallbackImage) {
  return image?.url || image?.src || image?.content || fallbackImage;
}

export default function OurSoftware({ cms }) {
  const h2 = cms?.getBlocks?.("h2") || [];
  const h5 = cms?.getBlocks?.("h5") || [];
  const h6 = cms?.getBlocks?.("h6") || [];
  const p = cms?.getBlocks?.("p") || [];
  const imgs = cms?.getBlocks?.("img") || [];

  const defaultSoftwareFeatures = [
  {
    icon: SiAdguard,
    image: getImageSrc(imgs[0], securityImg),
    title: h5[6]?.content || "Security",
    text: p[6]?.content || (
      <>
        Our platform utilizes <strong>advanced technology</strong> and protocols
        to safeguard your data. This ensures the confidentiality, integrity, and
        uptime of your system, giving you peace of mind.
      </>
    ),
  },
  {
    icon: FaUser,
    image: getImageSrc(imgs[1], userImage),
    title: h5[7]?.content || "User-Friendly interface",
    text: p[7]?.content || (
      <>
        Designed with both beginners and experienced bookmakers in mind, our
        user interface is straightforward and easy to navigate. Manage your
        sportsbook effortlessly with our streamlined platform.
      </>
    ),
  },
  {
    icon: FaPlay,
    image: getImageSrc(imgs[2], liveBetImage),
    title: h5[8]?.content || "Live Betting",
    text: p[8]?.content || (
      <>
        Keep your clients engaged with real-time betting opportunities. Live
        wagering allows players to place bets as the action unfolds, increasing
        their excitement and your revenue.
      </>
    ),
  },
  {
    icon: FaListUl,
    image: getImageSrc(imgs[3], reportImage),
    title: h5[9]?.content || "Real-Time Reporting",
    text: p[9]?.content || (
      <>
        Gain valuable insights with our comprehensive real-time reporting tools.
        Analyze key metrics to optimize your operations, identify betting
        trends, and make data-driven decisions to maximize profits.
      </>
    ),
  },
  {
    icon: FaBug,
    image: getImageSrc(imgs[4], detectionImage),
    title: h5[10]?.content || "Threat Detection",
    text: p[10]?.content || (
      <>
        Our systems constantly monitor for and mitigate potential threats before
        they disrupt your business. We remain vigilant in safeguarding your
        operations.
      </>
    ),
  },
];

  const softwareFeatures = defaultSoftwareFeatures.map((feature, index) => ({
    ...feature,
    title: h5[index + 6]?.content || feature.title,
    cmsText: p[index + 6]?.content || "",
  }));
  const [activeIndex, setActiveIndex] = useState(0);
  const activeFeature = softwareFeatures[activeIndex];

  return (
    <section className="our-software-section reveal-section reveal-animate">
      <SectionHeading
        eyebrow=""
        title={h2[1]?.content || "Our Software"}
        text={h6[1]?.content || "Reliable Technology for Smooth Management"}
        renderHtml={cms?.renderHtml}
      />

      <Container>
        <div className="software-showcase reveal-animate">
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
                  <span
                    dangerouslySetInnerHTML={cms.renderHtml(feature.title)}
                  />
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
              <h3
                dangerouslySetInnerHTML={cms.renderHtml(activeFeature.title)}
              />
              {activeFeature.cmsText ? (
                <p dangerouslySetInnerHTML={cms.renderHtml(activeFeature.cmsText)} />
              ) : (
                <p>{activeFeature.text}</p>
              )}
            </div>
          </article>
        </div>
      </Container>
    </section>
  );
}
