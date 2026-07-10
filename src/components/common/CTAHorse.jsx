import { Col, Container, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import ctaHorseImage from "../../assets/cta-img/closing-pages-horse-racing.png";
import useInViewOnce from "../../hooks/useInViewOnce.js";

export default function CTAHorse({
  title = "Get Started Today",
  text = "Enhance your sportsbook with our comprehensive horse racing solutions. Sign up now and provide your clients with an enjoyable betting experience. At PayPerHeadAgents.com, we are committed to helping you succeed.",
  buttonText = "Get Started",
  buttonTo = "/sign",
  imageAlt = "Horse racing sportsbook solutions",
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
                src={ctaHorseImage}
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
