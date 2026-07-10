import { Col, Container, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import ctaSportImage from "../../assets/cta-img/closing-pages-sportsbook.png";
import useInViewOnce from "../../hooks/useInViewOnce.js";

export default function CTASports({
  title = "Get Started Today",
  text = "Join the growing number of bookies who trust PayPerHeadAgents.com for their sportsbook solutions. Sign up now and discover how our platform can transform your operations and boost your success.",
  buttonText = "Get Started",
  buttonTo = "/sign",
  imageAlt = "Sportsbook solutions",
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
                src={ctaSportImage}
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
