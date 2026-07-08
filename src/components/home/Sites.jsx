import { useEffect, useState } from "react";
import { Container } from "react-bootstrap";
import tenStackDesktop from "../../assets/pph-sites/10stack-desktop.png";
import tenStackMobile from "../../assets/pph-sites/10stack-mobile.png";
import twoBetDesktop from "../../assets/pph-sites/2bet-desktop.png";
import twoBetMobile from "../../assets/pph-sites/2bet-mobile.png";
import twoBetBcDesktop from "../../assets/pph-sites/2betbc-desktop.png";
import twoBetBcMobile from "../../assets/pph-sites/2betbc-mobile.png";
import bet16888Desktop from "../../assets/pph-sites/bet16888-desktop.png";
import bet16888Mobile from "../../assets/pph-sites/bet16888-mobile.png";
import deviceTemplate from "../../assets/pph-sites/device-template.png";
import toplinesDesktop from "../../assets/pph-sites/toplines-desktop.png";
import toplinesMobile from "../../assets/pph-sites/toplines-mobile.png";
import topsetDesktop from "../../assets/pph-sites/topset9-desktop.png";
import topsetMobile from "../../assets/pph-sites/topset9-mobile.png";
import wagerDesktop from "../../assets/pph-sites/wager38-desktop.png";
import wagerMobile from "../../assets/pph-sites/wager38-mobile.png";
import SectionHeading from "../common/SectionHeading.jsx";

const siteProjects = [
  {
    name: "10Stack",
    desktop: tenStackDesktop,
    mobile: tenStackMobile,
  },
  {
    name: "2Bet",
    desktop: twoBetDesktop,
    mobile: twoBetMobile,
  },
  {
    name: "2BetBC",
    desktop: twoBetBcDesktop,
    mobile: twoBetBcMobile,
  },
  {
    name: "Bet16888",
    desktop: bet16888Desktop,
    mobile: bet16888Mobile,
  },
  {
    name: "Toplines",
    desktop: toplinesDesktop,
    mobile: toplinesMobile,
  },
  {
    name: "Topset9",
    desktop: topsetDesktop,
    mobile: topsetMobile,
  },
  {
    name: "Wager38",
    desktop: wagerDesktop,
    mobile: wagerMobile,
  },
];

function MediaFrame({ project, device }) {
  const source = project[device];

  if (source.endsWith(".mp4") || source.endsWith(".webm")) {
    return (
      <video
        aria-label={`${project.name} ${device} website preview`}
        autoPlay
        loop
        muted
        playsInline
        src={source}
      />
    );
  }

  return (
    <img
      alt={`${project.name} ${device} website preview`}
      src={source}
    />
  );
}

export function DeviceMockup({ activeIndex, projects = siteProjects }) {
  return (
    <div
      aria-live="polite"
      className="device-mockup"
      style={{ "--active-site": activeIndex }}
    >
      {projects.map((project, index) => (
        <div
          aria-hidden={index !== activeIndex}
          className={`device-mockup__project${index === activeIndex ? " is-active" : ""}`}
          key={project.name}
        >
          <div className="device-mockup__screen device-mockup__screen--desktop">
            <MediaFrame device="desktop" project={project} />
          </div>
          <div className="device-mockup__screen device-mockup__screen--mobile">
            <MediaFrame device="mobile" project={project} />
          </div>
        </div>
      ))}

      <img
        alt=""
        aria-hidden="true"
        className="device-mockup__template"
        src={deviceTemplate}
      />
    </div>
  );
}

export default function Sites() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProject = siteProjects[activeIndex];

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveIndex((currentIndex) => (currentIndex + 1) % siteProjects.length);
    }, 4500);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <section className="sites-section">
      <Container>
        <SectionHeading
          eyebrow="Custom Website Designs"
          title="Launch-Ready Sportsbook Sites"
          text="Preview responsive desktop and mobile sportsbook experiences built for branded pay-per-head operations."
        />

        <div className="sites-showcase">
          <DeviceMockup activeIndex={activeIndex} projects={siteProjects} />

          <div className="sites-showcase__footer">
            <p>{activeProject.name}</p>

            <div className="sites-showcase__controls" aria-label="Website previews">
              {siteProjects.map((project, index) => (
                <button
                  aria-label={`Show ${project.name}`}
                  aria-pressed={index === activeIndex}
                  className={index === activeIndex ? "is-active" : ""}
                  key={project.name}
                  onClick={() => setActiveIndex(index)}
                  type="button"
                />
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
