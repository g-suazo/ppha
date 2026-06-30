import { Container, Row, Col } from "react-bootstrap";
import ServiceDetail from "./ServiceDetail.jsx";
import FeatureHero from "../components/common/FeatureHero.jsx";
import featurepphaHero from "../assets/features-hero/ppha-casino-solutions.png";
import SectionHeading from "../components/common/SectionHeading.jsx";
import virtualCasino from "../assets/casino/casino7.jpg";
import liveCasino from "../assets/casino/pph-vc-background.jpg";
import CTACasino from "../components/common/CTACasino.jsx";
import ContactInfo from "../components/common/ContactInfo.jsx";
import CasinoCatalog from "../components/casino-catalog/CasinoCatalog.jsx";

export default function CasinoSolutions() {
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
            eyebrow="Explore"
            title="PayPerHeadAgents.com Casino Solutions"
            text="for your business."
          />
        </div>

        <div className="demo-intro mx-auto my-5 mb-lg-5 order-1 order-lg-0">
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
          className="casino-panel-wrap"
          style={{ "--casino-panel-bg": `url(${virtualCasino})` }}
        >
          <Container>
            <h3 className="sportsbook-features__subtitle mb-4 my-lg-5 text-center">
              Virtual Casino
            </h3>
            <div className="demo-intro mx-auto my-5 mb-lg-5 order-1 order-lg-0">
              <p>
                Virtual Casino Our virtual casino provides a convenient and
                enjoyable gaming experience for your clients, offering a
                selection of popular games. Our game library includes key
                favorites such as slots, blackjack, roulette, and video poker.
                This straightforward selection ensures that players can enjoy
                classic casino games with ease.
              </p>
            </div>
            <Row className="g-4 justify-content-center">
              <Col xs={12} md={4}>
                <div className="p-4 bg-body text-dark rounded-3 h-100">
                  <h4 className="border-top border-danger pt-2">
                    Popular Games Selection
                  </h4>
                  <p>
                    Access essential casino games that cater to general
                    preferences and are easy to play.
                  </p>
                </div>
              </Col>
              <Col xs={12} md={4}>
                <div className="p-4 bg-body text-dark rounded-3 h-100">
                  <h4 className="border-top border-danger pt-2">
                    Straightforward Experience
                  </h4>
                  <p>
                    Our user-friendly interface ensures a seamless gaming
                    experience for your clients.
                  </p>
                </div>
              </Col>
              <Col xs={12} md={4}>
                <div className="p-4 bg-body text-dark rounded-3 h-100">
                  <h4 className="border-top border-danger pt-2">
                    Reliable Software
                  </h4>
                  <p>
                    Our virtual casino is powered by trusted software that
                    guarantees smooth gameplay and reliable performance.
                  </p>
                </div>
              </Col>
            </Row>
          </Container>
        </div>

        <div
          className="casino-panel-wrap"
          style={{ "--casino-panel-bg": `url(${liveCasino})` }}
        >
          <Container>
            <h3 className="sportsbook-features__subtitle mb-4 my-lg-5 text-center">
              Live Casino
            </h3>
            <div className="demo-intro mx-auto my-5 mb-lg-5 order-1 order-lg-0">
              <p>
                Are your customers craving real-time casino interaction? Our
                live casino solutions provide an immersive experience. Players
                can join live dealer games and interact with professional
                dealers in real time. This immersive experience replicates the
                atmosphere of a real-life casino, complete with the social
                interaction that players crave. Our live casino offers popular
                games such as Live Blackjack, Live Baccarat, and Live Roulette.
              </p>
            </div>
            <Row className="g-4 justify-content-center">
              <Col xs={12} md={4}>
                <div className="p-4 bg-body text-dark rounded-3 h-100">
                  <h4 className="border-top border-danger pt-2">
                    Popular Games Selection
                  </h4>
                  <p>
                    Access essential casino games that cater to general
                    preferences and are easy to play.
                  </p>
                </div>
              </Col>
              <Col xs={12} md={4}>
                <div className="p-4 bg-body text-dark rounded-3 h-100">
                  <h4 className="border-top border-danger pt-2">
                    Straightforward Experience
                  </h4>
                  <p>
                    Our user-friendly interface ensures a seamless gaming
                    experience for your clients.
                  </p>
                </div>
              </Col>
              <Col xs={12} md={4}>
                <div className="p-4 bg-body text-dark rounded-3 h-100">
                  <h4 className="border-top border-danger pt-2">
                    Reliable Software
                  </h4>
                  <p>
                    Our virtual casino is powered by trusted software that
                    guarantees smooth gameplay and reliable performance.
                  </p>
                </div>
              </Col>
            </Row>
          </Container>
        </div>
      </section>

      <CTACasino />

      <ContactInfo />
    </>
  );
}
