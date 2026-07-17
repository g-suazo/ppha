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

function getImageSrc(image, fallbackImage) {
  return image?.url || image?.src || image?.content || fallbackImage;
}

export default function CasinoSolutions() {
  const { helmet, getBlocks  } = useCmsPage("BasicPage", {
    title: "Casino Solutions",
    defaultHelmet: {
      title: "Casino Solutions | PPHA",
      description:
        "Explore PPHA virtual and live casino solutions for your sportsbook business.",
    },
  });

  const h1 = getBlocks("h1");
  const h2 = getBlocks("h2");
  const h5 = getBlocks("h5");
  const p = getBlocks("p");
  const divs = getBlocks("div");
  const imgs = getBlocks("img");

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
  ].map((card, index) => ({
    ...card,
    title: h5[index]?.content || card.title,
    text: p[index + 2]?.content || card.text,
  }));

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
  ].map((feature, index) => ({
    ...feature,
    title: h5[index + 3]?.content || feature.title,
    text: p[index + 6]?.content || feature.text,
  }));

  return (
    <>
      <PageHelmet helmet={helmet} />
      <FeatureHero
        title={h1[0]?.content || "Casino Solutions"}
        buttonText={divs[0]?.content || "Get Started Now!"}
        image={getImageSrc(imgs[0], featurepphaHero)}
        imageAlt={imgs[0]?.alt || "Pay Per Head sportsbook, horse racing, and casino services"}
      />

      <Container>
        <div className="mt-5">
          <SectionHeading
            eyebrow={divs[1]?.content || "Explore"}
            title={h2[0]?.content || "PayPerHeadAgents.com Casino Solutions"}
            text={divs[2]?.content || "for your business."}
          />
        </div>

        <div className="demo-intro accent-copy mx-auto my-5 mb-lg-5 order-1 order-lg-0">
         {p[0]?.content && <p>{p[0]?.content}</p>}
        </div>
      </Container>

      <CasinoCatalog />

      <section>
        <div
          className="casino-panel-wrap casino-panel-wrap--virtual"
          style={{
            "--casino-panel-bg": `url(${getImageSrc(imgs[1], virtualCasino)})`,
          }}
        >
          <Container>
            <div className="casino-virtual__intro mx-auto text-center">
              <h3 className="sportsbook-features__subtitle mb-4 my-lg-5 text-center">
             {h2[1]?.content || "Virtual Casino"}
              </h3>
              {p[1]?.content && <p>{p[1]?.content}</p>}
            </div>

            <div className="casino-virtual__cards">
              <Row className="g-0">
                {virtualCasinoCards.map((item, index) => (
                  <Col xs={12} lg={4} key={`virtual-casino-card-${index}`}>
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
          style={{
            "--casino-panel-bg": `url(${getImageSrc(imgs[2], liveCasino)})`,
          }}
        >
          <Container fluid className="px-0">
            <Row className="g-0 align-items-stretch casino-live__layout">
              <Col xs={12} lg={7}>
                <div className="casino-live__content">
                  <h3 className="sportsbook-features__subtitle mb-4 my-lg-5">
                    {h2[2]?.content || "Live Casino"}
                  </h3>
                  <p className="casino-live__lead">
                    {p[5]?.content ||
                      "Are your customers craving real-time casino interaction? Our live casino solutions provide an immersive experience."}
                  </p>

                  <div className="casino-live__features">
                    {liveCasinoFeatures.map((item, index) => (
                      <div
                        className="casino-live-feature"
                        key={`live-casino-feature-${index}`}
                      >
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

              <Col xs={12} lg={5}>
                <div className="casino-live__visual" aria-hidden="true" />
              </Col>
            </Row>
          </Container>
        </div>
      </section>

      <section
        className="casino-peek-cta"
        aria-label="Explore our casino platform"
        style={{ "--casino-peek-bg": `url(${casinoPeek})` }}
      >
        <Container>
          <div className="casino-peek-cta__layout">
            <Link
              className="btn btn-outline-action casino-peek-cta__side-action casino-peek-cta__side-action--demo"
              to="/demo"
            >
              Request Demo
            </Link>

            <Link
              className="btn btn-primary-action casino-peek-cta__side-action casino-peek-cta__side-action--contact"
              to="/contact-us"
            >
              Contact Us
            </Link>
          </div>
        </Container>
      </section>

      <CTACasino />

      <ContactInfo />
    </>
  );
}
