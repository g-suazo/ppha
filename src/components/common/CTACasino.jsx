import { Col, Container, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import ctaCasinoImage from "../../assets/cta-img/cta-casino.png";
import useInViewOnce from "../../hooks/useInViewOnce.js";

export default function CTACasino({
  title = "Get Started Today",
  text = "Enhance your sportsbook with our comprehensive casino solutions. Whether you choose our virtual casino or live casino, we provide the tools and support needed to offer an exceptional gaming experience to your clients. Sign up now and take your business to the next level with PayPerHeadAgents.com.",
  buttonText = "Get Started",
  buttonTo = "/sign",
  imageAlt = "Casino  solutions",
}) {
  const mediaRef = useInViewOnce();

  return (
    <section className="cta-casino">
      <Container>
        <Row className="align-items-center justify-content-center g-4">
          <Col xs={12} lg={5}>
            <div className="cta-casino__content">
              <h2>{title}</h2>
              <p>{text}</p>
              <Link className="btn btn-outline-action cta-casino__button" to={buttonTo}>
                {buttonText}
              </Link>
            </div>
          </Col>
          <Col xs={12} lg={7}>
            <div className="cta-casino__media cta-casino__media--reveal" ref={mediaRef}>
              <img
                className="img-fluid"
                src={ctaCasinoImage}
                alt={imageAlt}
                width="500"
                height="500"
              />
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
