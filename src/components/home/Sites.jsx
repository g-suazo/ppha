import { useEffect, useState } from "react";
import { Container } from "react-bootstrap";
import tenStackDesktop from "../../assets/pph-sites/10stack.jpg";
import tenStackMobile from "../../assets/pph-sites/10stack-mobile.png";
import twoBetDesktop from "../../assets/pph-sites/2bet.jpg";
import twoBetMobile from "../../assets/pph-sites/2bet-mobile.png";
import twoBetBcDesktop from "../../assets/pph-sites/2betbc.jpg";
import twoBetBcMobile from "../../assets/pph-sites/2betbc-mobile.png";
import bet16888Desktop from "../../assets/pph-sites/bet16888-desktop.png";
import bet16888Mobile from "../../assets/pph-sites/bet16888-mobile.png";
import deviceTemplate from "../../assets/pph-sites/device-template.png";
import toplinesDesktop from "../../assets/pph-sites/toplines.jpg";
import toplinesMobile from "../../assets/pph-sites/toplines-mobile.png";
import topsetDesktop from "../../assets/pph-sites/topset9.jpg";
import topsetMobile from "../../assets/pph-sites/topset9-mobile.png";
import wagerDesktop from "../../assets/pph-sites/wager38.jpg";
import wagerMobile from "../../assets/pph-sites/wager38-mobile.png";
import SectionHeading from "../common/SectionHeading.jsx";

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

  return <img alt={`${project.name} ${device} website preview`} src={source} />;
}

export function DeviceMockup({ activeIndex, projects = [] }) {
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

function getImageSrc(image, fallbackImage) {
  return image?.url || image?.src || image?.content || fallbackImage;
}

export default function Sites({ cms }) {
  const h2 = cms?.getBlocks?.("h2") || [];
  const h6 = cms?.getBlocks?.("h6") || [];
  const divs = cms?.getBlocks?.("div") || [];
  const imgs = cms?.getBlocks?.("img") || [];

  const siteProjects = [
    {
      name: "10Stack",
      desktop: getImageSrc(imgs[11], tenStackDesktop),
      mobile: getImageSrc(imgs[12], tenStackMobile),
    },
    {
      name: "2Bet",
      desktop: getImageSrc(imgs[13], twoBetDesktop),
      mobile: getImageSrc(imgs[14], twoBetMobile),
    },
    {
      name: "2BetBC",
      desktop: getImageSrc(imgs[15], twoBetBcDesktop),
      mobile: getImageSrc(imgs[16], twoBetBcMobile),
    },
    {
      name: "Bet16888",
      desktop: getImageSrc(imgs[17], bet16888Desktop),
      mobile: getImageSrc(imgs[18], bet16888Mobile),
    },
    {
      name: "Toplines",
      desktop: getImageSrc(imgs[19], toplinesDesktop),
      mobile: getImageSrc(imgs[20], toplinesMobile),
    },
    {
      name: "Topset9",
      desktop: getImageSrc(imgs[21], topsetDesktop),
      mobile: getImageSrc(imgs[22], topsetMobile),
    },
    {
      name: "Wager38",
      desktop: getImageSrc(imgs[23], wagerDesktop),
      mobile: getImageSrc(imgs[24], wagerMobile),
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const activeProject = siteProjects[activeIndex];
  const projectCount = siteProjects.length;

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveIndex(
        (currentIndex) => (currentIndex + 1) % projectCount,
      );
    }, 4500);

    return () => window.clearInterval(intervalId);
  }, [projectCount]);

  return (
    <section className="sites-section reveal-section reveal-animate">
      <Container>
        <SectionHeading
          eyebrow={divs[1]?.content || "Custom Website Designs"}
          title={h2[3]?.content || "Launch-Ready Sportsbook Sites"}
          text={
            h6[3]?.content ||
            "Preview responsive desktop and mobile sportsbook experiences built for branded pay-per-head operations."
          }
          renderHtml={cms?.renderHtml}
        />

        <div className="sites-showcase reveal-animate">
          <DeviceMockup activeIndex={activeIndex} projects={siteProjects} />

          <div className="sites-showcase__footer">
            <p>{activeProject.name}</p>

            <div
              className="sites-showcase__controls"
              aria-label="Website previews"
            >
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
