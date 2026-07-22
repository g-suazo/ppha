import { useState } from "react";
import { Container, Tab, Tabs } from "react-bootstrap";
import FeatureHero from "../../components/common/FeatureHero.jsx";
import SectionHeading from "../../components/common/SectionHeading.jsx";
import featurepphaHero from "../../assets/features-hero/ppha-horse-racing.png";
import horsesImg from "../../assets/horse/horse-racing-essence.jpg";
import mobileHorseImg from "../../assets/horse/mobile_horse.png";
import bettingVideo from "../../assets/video/horse-ppha.webm";
import { FaArrowLeft, FaArrowRight, FaFlag } from "react-icons/fa";
import CTAHorse from "../../components/common/CTAHorse.jsx";
import ContactInfo from "../../components/common/ContactInfo.jsx";
import PageHelmet from "../../components/common/PageHelmet.jsx";
import useCmsPage from "../../hooks/useCmsPage.js";

function getImageSrc(image, fallbackImage) {
  return image?.url || image?.src || image?.content || fallbackImage;
}

function getListItems(block, fallbackItems) {
  const items = [...String(block?.content || "").matchAll(/<li[^>]*>(.*?)<\/li>/gi)]
    .map((match) => match[1].replace(/<[^>]*>/g, "").trim())
    .filter(Boolean);

  return items.length ? items : fallbackItems;
}

export default function HorseRacing() {
  const [activeBettingOption, setActiveBettingOption] = useState(0);
  const { helmet, getBlocks, getMediaSrc, renderHtml } = useCmsPage("BasicPage", {
    title: "Horse Racing",
    defaultHelmet: {
      title: "Horse Racing Solutions | Pay Per Head Agents",
      description:
        "Explore Pay Per Head Agents horse racing coverage, wagering options, and mobile betting solutions.",
    },
  });

  const h1 = getBlocks("h1");
  const h2 = getBlocks("h2");
  const h3 = getBlocks("h3");
  const h5 = getBlocks("h5");
  const p = getBlocks("p");
  const divs = getBlocks("div");
  const imgs = getBlocks("img");
  const videos = getBlocks("video");
  const lists = getBlocks("ul");
  const bettingVideoSrc = getMediaSrc(videos[0], bettingVideo);

  const specialRaceFallbacks = [
    {
      name: "All Breeders' Cup Races",
      location: "Championship week",
    },
    { name: "Belmont Stakes", location: "Triple Crown" },
    { name: "Dubai Racing", location: "International card" },
    { name: "Kentucky Derby Advance", location: "Derby markets" },
    { name: "Preakness Stakes", location: "Classic races" },
  ];
  const specialRaces = getListItems(
    lists[0],
    specialRaceFallbacks.map((race) => race.name),
  ).map((name, index) => ({
    name,
    location: specialRaceFallbacks[index]?.location || "Featured race",
  }));
  const ribbonRaces = [...specialRaces, ...specialRaces];

  const bettingOptions = [
    {
      title: "Straight Wagers",
      text: "Simple bets on a single horse to win, place, or show.",
    },
    {
      title: "Exactas",
      text: "Bet on the first two horses in the correct order.",
    },
    {
      title: "Exacta Boxes",
      text: "Bet on the first two horses in any order.",
    },
    {
      title: "Quinellas",
      text: "Bet on the first two horses in any order.",
    },
    {
      title: "Daily Doubles",
      text: "Bet on the winners of two consecutive races.",
    },
    {
      title: "Pick 3 and Pick 4",
      text: "Bet on the winners of three or four consecutive races.",
    },
    {
      title: "Trifectas",
      text: "Bet on the first three horses in the correct order.",
    },
  ].map((option, index) => ({
    ...option,
    title: h5[index]?.content || option.title,
    text: p[index + 2]?.content || option.text,
  }));
  const activeOption = bettingOptions[activeBettingOption];
  const goToPreviousOption = () => {
    setActiveBettingOption((current) =>
      current === 0 ? bettingOptions.length - 1 : current - 1,
    );
  };
  const goToNextOption = () => {
    setActiveBettingOption((current) =>
      current === bettingOptions.length - 1 ? 0 : current + 1,
    );
  };
  const orderedBettingOptions = [
    ...bettingOptions.slice(activeBettingOption + 1),
    ...bettingOptions.slice(0, activeBettingOption),
  ];

  const trackGroups = [
    {
      key: "a",
      title: "A Tracks",
      tracks: [
        "Aqueduct",
        "Arlington",
        "Belmont",
        "Churchill Downs",
        "Del Mar",
        "Fairplex Park",
        "Gulfstream",
        "Hollywood Park",
        "Keeneland",
        "Louisiana Downs",
        "Meadowlands",
        "Oaklawn Park",
        "Santa Anita Park",
        "Saratoga",
        "Retama Park",
        "River Downs",
        "Ruidoso Downs",
        "Sam Houston Race Park",
      ],
    },
    {
      key: "b",
      title: "B Tracks",
      tracks: [
        "Calder Race Course",
        "Fairgrounds",
        "Golden Gate",
        "Hawthorne",
        "Monmouth",
        "Mountaineer Park",
        "Pimlico",
        "Turf Paradise",
        "Turfway Park",
      ],
    },
    {
      key: "c",
      title: "C Tracks",
      tracks: [
        "Bay Meadows",
        "Colonial Downs",
        "Delaware Park",
        "Delta Downs",
        "Ellis Park",
        "Finger Lakes",
        "Laurel Park",
        "Lone Star Park",
        "Meadowlands Harness",
        "Philadelphia Park",
        "Tampa Bay Downs",
        "Woodbine",
        "Santa Rosa",
        "Solano",
        "Suffolk Downs",
        "Sunland Park",
        "The Meadows",
      ],
    },
    {
      key: "d",
      title: "D Tracks",
      tracks: [
        "Balmoral Park",
        "Beulah Park",
        "Cal Expo",
        "Charlestown",
        "Dover Downs",
        "Emerald Downs",
        "Evangeline Downs",
        "Fort Erie",
        "Freehold Raceway",
        "Hawthorne Harness",
        "Hoosier Park",
        "Indiana Downs",
        "Kentucky Downs",
        "Los Alamitos",
        "Maywood Park",
        "Mohawk Raceway",
        "Monticello Raceway",
        "Northfield Park",
        "Penn National",
        "Pocono Downs",
        "Pomona",
        "Pompano Park",
        "Portland Meadows",
        "Prairie Meadows",
        "Presque Isles Downs",
        "Remington Park",
      ],
    },
  ].map((group, index) => ({
    ...group,
    title: h3[index + 1]?.content || group.title,
    tracks: getListItems(lists[index + 1], group.tracks),
  }));
  return (
    <>
      <PageHelmet helmet={helmet} />
      <FeatureHero
        title={h1[0]?.content || "Horse Racing"}
        image={getImageSrc(imgs[0], featurepphaHero)}
        buttonText={divs[0]?.content || "Get Started Now!"}
        imageAlt={
          imgs[0]?.alt ||
          "Pay Per Head sportsbook, horse racing, and casino services"
        }
      />

      <Container className="reveal-section reveal-animate">
        <div className="mt-5">
          <SectionHeading
            eyebrow={divs[1]?.content || "Expand your sportsbook offerings"}
            title={
              h2[0]?.content || "and elevate your clients' betting experience"
            }
            text={
              divs[2]?.content ||
              "with PayPerHeadAgents.com’s industry-leading horse racing solutions. Our platform is equipped with advanced features that cater to the needs of horse racing enthusiasts, ensuring comprehensive coverage and seamless operations."
            }
          />
          {p[0]?.content && (
            <p
              className="accent-copy mx-auto my-5 mb-lg-5"
              dangerouslySetInnerHTML={renderHtml(p[0].content)}
            />
          )}
        </div>
      </Container>

      <section className="racetracks-section py-5">
        <div
          className="horse-panel-wrap"
          style={{
            "--tools-panel-bg": `url(${getImageSrc(imgs[1], horsesImg)})`,
          }}
        >
          <Container>
            <section className="mt-5 reveal-section reveal-animate">
              <div className="text-center mb-5">
                {h2[1]?.content && (
                  <h2
                    className="section-title"
                    dangerouslySetInnerHTML={renderHtml(h2[1].content)}
                  />
                )}
              </div>
              <div className="demo-intro accent-copy mx-auto my-5 mb-lg-5 order-1 order-lg-0">
                {p[1]?.content && (
                  <p dangerouslySetInnerHTML={renderHtml(p[1].content)} />
                )}
              </div>
            </section>
          </Container>
        </div>

        <div className="text-center my-5 reveal-section reveal-animate">
          <span
            className="section-kicker"
            dangerouslySetInnerHTML={renderHtml(
              divs[3]?.content || "Horse Racing Coverage",
            )}
          />
          {h2[2]?.content && (
            <h2
              className="section-title"
              dangerouslySetInnerHTML={renderHtml(h2[2].content)}
            />
          )}
          <p className="text-secondary mx-auto" style={{ maxWidth: 720 }}>
            {divs[4]?.content ||
              "Access betting coverage across major racing events and a wide network of premium tracks."}
          </p>
        </div>

        <Container>
          <div className="special-races__heading">
            {h3[0]?.content && (
              <span
                className="special-races__heading-label"
                dangerouslySetInnerHTML={renderHtml(h3[0].content)}
              />
            )}
          </div>
        </Container>
        <div className="special-races mb-5 reveal-section reveal-animate">

          <div
            className="race-ribbon"
            aria-label="Featured horse racing events"
          >
            <div className="race-ribbon__track">
              {ribbonRaces.map((race, index) => (
                <article
                  className="race-ribbon__item"
                  key={`${race.name}-${index}`}
                >
                  <div>
                    <span>{race.location}</span>
                    <h4>{race.name}</h4>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
        <Container>
          <Tabs defaultActiveKey="a" className="racetrack-tabs mb-4" justify>
            {trackGroups.map((group) => (
              <Tab eventKey={group.key} title={group.title} key={group.key}>
                <div className="track-directory">
                  {group.tracks.map((track) => (
                    <div className="track-chip" key={track}>
                      <span className="track-chip__flag" aria-hidden="true">
                        <FaFlag />
                      </span>
                      <span>{track}</span>
                    </div>
                  ))}
                </div>
              </Tab>
            ))}
          </Tabs>

          <section className="betting-options-section reveal-section reveal-animate">
            <div className="text-center my-5">
              <span
                className="section-kicker"
                dangerouslySetInnerHTML={renderHtml(
                  divs[5]?.content || "Advance",
                )}
              />
              <h2
                className="section-title"
                dangerouslySetInnerHTML={renderHtml(
                  h2[3]?.content || "Advanced Betting Options",
                )}
              />
              <p
                className="text-secondary mx-auto"
                style={{ maxWidth: 720 }}
                dangerouslySetInnerHTML={renderHtml(
                  divs[6]?.content ||
                    "Discover a comprehensive range of betting options designed to maximize your customers’ enjoyment.",
                )}
              />
            </div>
            <div className="betting-options-section__controls">
              <button
                type="button"
                aria-label="Previous betting option"
                onClick={goToPreviousOption}
              >
                <FaArrowLeft />
              </button>
              <button
                type="button"
                aria-label="Next betting option"
                onClick={goToNextOption}
              >
                <FaArrowRight />
              </button>
            </div>
            <div className="betting-options-layout">
              <div className="betting-options-video">
                <video src={bettingVideoSrc} autoPlay muted loop playsInline />
                <div className="betting-options-video__overlay">
                  <h3>{activeOption.title}</h3>
                  <p>{activeOption.text}</p>
                </div>
              </div>

              <div
                className="betting-options-carousel d-none d-md-block"
                aria-live="polite"
              >
                <div className="betting-options-carousel__track">
                  {orderedBettingOptions.map((option, index) => (
                    <article
                      className={`betting-option-card ${
                        index === 0 ? "is-active" : ""
                      }`}
                      key={option.title}
                    >
                      <div className="betting-option-card__top">
                        <FaFlag />
                      </div>
                      <h3>{option.title}</h3>
                      <p>{option.text}</p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="mobile-compatibility-section my-5 reveal-section reveal-animate">
            <div className="mobile-compatibility-layout">
              <div className="mobile-horse-showcase" aria-hidden="true">
                <img src={getImageSrc(imgs[2], mobileHorseImg)} alt="" />
                {bettingOptions.slice(0, 4).map((option, index) => (
                  <span
                    className={`mobile-horse-showcase__pop mobile-horse-showcase__pop--${index + 1}`}
                    key={option.title}
                  >
                    {option.title}
                  </span>
                ))}
              </div>
              <div className="mobile-compatibility-copy">
                <h2
                  className="section-title"
                  dangerouslySetInnerHTML={renderHtml(
                    h2[4]?.content || "Mobile Compatibility",
                  )}
                />
                <p className="text-secondary">
                  {p[9]?.content ||
                    "Your Customers Can Bet Anywhere, Anytime. Give your customers the convenience of placing horse racing bets on their terms. Our mobile-compatible platform offers a smooth experience, whether they're on the go or at home. With seamless integration across devices, they'll never miss a race and can turn every event into a thrilling betting opportunity."}
                </p>
              </div>
            </div>
          </section>
        </Container>
      </section>

      <CTAHorse />

      <ContactInfo text="If you have any questions or need further information, don't hesitate to contact us. Our team is here to help you make the most of our horse racing solutions." />
    </>
  );
}
