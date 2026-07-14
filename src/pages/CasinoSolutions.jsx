import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import FeatureHero from "../components/common/FeatureHero.jsx";
import featurepphaHero from "../assets/features-hero/ppha-casino-solutions.png";
import SectionHeading from "../components/common/SectionHeading.jsx";
import virtualCasino from "../assets/casino/casino7.jpg";
import liveCasino from "../assets/casino/pph-vc-background.jpg";
import casinoPeek from "../assets/casino/casino-peek.jpg";
import CTACasino from "../components/common/CTACasino.jsx";
import ContactInfo from "../components/common/ContactInfo.jsx";
import CasinoCatalog from "../components/casino-catalog/CasinoCatalog.jsx";
import PageHelmet from "../components/common/PageHelmet.jsx";
import useCmsPage from "../hooks/useCmsPage.js";
import useReveal from "../hooks/useReveal.js";

export default function CasinoSolutions() {
  useReveal();
  const { helmet } = useCmsPage("BasicPage", {
    title: "Casino Solutions",
    defaultHelmet: {
      title: "Casino Solutions | PPHA",
      description:
        "Explore PPHA virtual and live casino solutions for your sportsbook business.",
    },
  });

  const virtualCasinoCards = [
    {
      title: "Popular Games Selection",
      text: "Access essential casino games that cater to general preferences and are easy to play. High-retention titles that drive volume.",
    },
    {
      title: "Straightforward Experience",
      text: "Our user-friendly interface ensures a seamless gaming experience for your clients. No learning curve, just pure action.",
    },
    {
      title: "Reliable Software",
      text: "Powered by trusted software that guarantees smooth gameplay and reliable performance across all browser environments.",
    },
  ];

  const liveCasinoFeatures = [
    {
      title: "Immersive Interaction",
      text: "Real-time video streaming with multi-angle camera support.",
    },
    {
      title: "Professional Dealers",
      text: "Highly trained, professional staff handling every game round.",
    },
    {
      title: "VIP Game Variety",
      text: "Live Blackjack, Baccarat, and Roulette with various table limits.",
    },
  ];

  return (
    <>
      <PageHelmet helmet={helmet} />
      <FeatureHero
        title="Casino Solutions"
        image={featurepphaHero}
        imageAlt="Pay Per Head sportsbook, horse racing, and casino services"
      />

      <Container>
        <div className="mt-5">
          <SectionHeading
            eyebrow="Explore"
            title="PayPerHeadAgents.com Casino Solutions"
            text="for your business."
          />
        </div>

        <div className="demo-intro accent-copy mx-auto my-5 mb-lg-5 order-1 order-lg-0">
          <p>
            At PayPerHeadAgents.com, we offer comprehensive casino solutions
            designed to enhance your business and provide an engaging experience
            for your clients. Our platform features both virtual casino games
            and live casino options, ensuring a versatile and exciting gaming
            experience for all users.
          </p>
        </div>
      </Container>

      <CasinoCatalog />

      <section>
        <div
          className="casino-panel-wrap casino-panel-wrap--virtual"
          style={{ "--casino-panel-bg": `url(${virtualCasino})` }}
        >
          <Container>
            <div className="casino-virtual__intro mx-auto text-center">
              <h3 className="sportsbook-features__subtitle mb-4 my-lg-5 text-center">
                Virtual Casino
              </h3>
              <p>
                Our virtual casino provides a convenient and enjoyable gaming
                experience, offering a library of classics including slots,
                blackjack, roulette, and video poker.
              </p>
            </div>

            <div className="casino-virtual__cards">
              <Row className="g-0">
                {virtualCasinoCards.map((item) => (
                  <Col xs={12} lg={4} key={item.title}>
                    <article className="casino-virtual-card h-100">
                      <h4>{item.title}</h4>
                      <p>{item.text}</p>
                    </article>
                  </Col>
                ))}
              </Row>
            </div>
          </Container>
        </div>

        <div
          className="casino-panel-wrap casino-panel-wrap--live"
          style={{ "--casino-panel-bg": `url(${liveCasino})` }}
        >
          <Container fluid className="px-0">
            <Row className="g-0 align-items-stretch casino-live__layout">
              <Col xs={12} lg={6}>
                <div className="casino-live__content">
                  <h3 className="sportsbook-features__subtitle mb-4 my-lg-5">
                    Live Casino
                  </h3>
                  <p className="casino-live__lead">
                    Are your customers craving real-time casino interaction? Our
                    live dealer solutions replicate the atmosphere of a real-life
                    casino with professional dealers and social features.
                  </p>

                  <div className="casino-live__features">
                    {liveCasinoFeatures.map((item) => (
                      <div className="casino-live-feature" key={item.title}>
                        <span className="casino-live-feature__icon" />
                        <div>
                          <h4>{item.title}</h4>
                          <p>{item.text}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Col>

              <Col xs={12} lg={6}>
                <div className="casino-live__visual" aria-hidden="true" />
              </Col>
            </Row>
          </Container>
        </div>
      </section>

      <section className="casino-peek-cta" aria-labelledby="casino-peek-cta-title">
        <Container fluid className="px-0">
          <Row className="align-items-stretch g-0">
            <Col xs={12} lg={7} className="order-1 order-lg-0">
              <div className="casino-peek-cta__media" data-reveal>
                <img
                  src={casinoPeek}
                  alt="Casino games preview inside the PayPerHeadAgents platform"
                  width="760"
                  height="520"
                />
              </div>
            </Col>

            <Col xs={12} lg={5} className="order-0 order-lg-1">
              <div className="casino-peek-cta__content">
                <h2 id="casino-peek-cta-title" className="mt-3 mt-lg-0">
                  1000+ Casino <span>Titles Now Available</span>
                </h2>
                <p className="text-secondary text-small">
                  Offer a complete casino experience. Give your players access
                  to a deep catalog of high-stakes games built for maximum
                  engagement.
                </p>
                <div className="casino-peek-cta__actions">
                  <Link className="btn btn-primary-action" to="/demo">
                    Request Demo
                  </Link>
                  <Link className="btn btn-outline-action" to="/contact-us">
                    Contact Us
                  </Link>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <CTACasino />

      <ContactInfo />
    </>
  );
}
