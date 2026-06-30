import { Container, Row, Col, Tab, Tabs } from "react-bootstrap";
import FeatureHero from "../components/common/FeatureHero.jsx";
import SectionHeading from "../components/common/SectionHeading.jsx";
import featurepphaHero from "../assets/features-hero/ppha-horse-racing.png";
import horsesImg from "../assets/horse/horse-racing-essence.jpg";
import breedersCupLogo from "../assets/horse/horse-special/Breeders_Cup_Identity_White_TM.png";
import belmontStakesLogo from "../assets/horse/horse-special/belmont.png";
import dubaiRacingLogo from "../assets/horse/horse-special/DRC_HOR_RGB-2-220x64.webp";
import kentuckyDerbyLogo from "../assets/horse/horse-special/Kentucky-derby-logo-black-1.svg";
import preaknessStakesLogo from "../assets/horse/horse-special/Preakness_Stakes_logo.svg.png";

export default function HorseRacing() {
  const specialRaces = [
    {
      name: "All Breeders' Cup Races",
      logo: breedersCupLogo,
      logoClassName: "race-feature-card__logo--dark",
    },
    { name: "Belmont Stakes", logo: belmontStakesLogo },
    { name: "Dubai Racing", logo: dubaiRacingLogo },
    { name: "Kentucky Derby Advance", logo: kentuckyDerbyLogo },
    { name: "Preakness Stakes", logo: preaknessStakesLogo },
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
  ];
  return (
    <>
      <FeatureHero
        title="Casino Solutions"
        image={featurepphaHero}
        imageAlt="Pay Per Head sportsbook, horse racing, and casino services"
      />

      <Container>
        <div className="mt-5">
          <SectionHeading
            eyebrow="Expand your sportsbook offerings"
            title="and elevate your clients' betting experience"
            text="with PayPerHeadAgents.com’s industry-leading horse racing solutions."
          />
        </div>

        <div className="demo-intro accent-copy mx-auto my-5 mb-lg-5 order-1 order-lg-0">
          <p>
            Our platform is equipped with advanced features that cater to the
            needs of horse racing enthusiasts, ensuring comprehensive coverage
            and seamless operations.
          </p>
        </div>
      </Container>

      <div
        className="horse-panel-wrap"
        style={{ "--tools-panel-bg": `url(${horsesImg})` }}
      >
        <Container>
          <section className="mt-5">
            <h3 className="mb-4 my-lg-5">Comprehensive Race Coverage</h3>

            <div className="demo-intro accent-copy mx-auto my-5 mb-lg-5 order-1 order-lg-0">
              <p>
                Our horse racing platform covers a wide range of races from
                around the world, including all major racetracks and special
                events. Whether your clients are interested in local events or
                international derbies, we have them covered.
              </p>
            </div>
          </section>
        </Container>
      </div>

      <section className="racetracks-section py-5">
        <Container>
          <div className="text-center mb-5">
            <span className="section-kicker">Horse Racing Coverage</span>
            <h2>Racetracks We Cover</h2>
            <p className="text-secondary mx-auto" style={{ maxWidth: 720 }}>
              Access betting coverage across major racing events and a wide
              network of premium tracks.
            </p>
          </div>

          <div className="special-races mb-5">
            <h3>Special Category</h3>

            <Row className="g-3 mt-3 justify-content-center align-content-stretch">
              {specialRaces.map((race) => (
                <Col xs={12} sm={6} lg={4} key={race.name}>
                  <div className="race-feature-card">
                    <span>Featured Event</span>
                    <div className="race-feature-card__heading">
                      <h4>{race.name}</h4>
                      <div
                        className={`race-feature-card__logo ${race.logoClassName ?? ""}`}
                      >
                        <img src={race.logo} alt={`${race.name} logo`} />
                      </div>
                    </div>
                  </div>
                </Col>
              ))}
            </Row>
          </div>

          <Tabs defaultActiveKey="a" className="racetrack-tabs mb-4" justify>
            {trackGroups.map((group) => (
              <Tab eventKey={group.key} title={group.title} key={group.key}>
                <div className="track-directory">
                  {group.tracks.map((track) => (
                    <div className="track-chip" key={track}>
                      {track}
                    </div>
                  ))}
                </div>
              </Tab>
            ))}
          </Tabs>
        </Container>
      </section>
    </>
  );
}
