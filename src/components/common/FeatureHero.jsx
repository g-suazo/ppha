import { Button, Col, Container, Row } from "react-bootstrap";
import { FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function FeatureHero({
  title,
  image,
  buttonText,
  imageAlt = "",
  buttonTo = "/get-started",
}) {
  const titleParts = title.trim().split(/\s+/);
  const outlineTitle = titleParts.pop() || title;
  const solidTitle = titleParts.join(" ") || title;

  return (
    <section className="feature-hero d-flex align-items-center overflow-hidden position-relative px-3 px-sm-0 pt-5 pb-4 pb-lg-5">
      <Container
        fluid
        className="feature-hero__content position-relative z-1 mt-5 px-0 ps-lg-5 pe-lg-0"
      >
        <Row className="align-items-center g-4 g-lg-5">
          <Col
            xs={12}
            lg={5}
            className="feature-hero__copy text-center text-lg-start order-1 order-lg-0 ps-0 ps-lg-5"
          >
            <span className="feature-hero__kicker">Premium Solutions</span>
            <h1 className="feature-hero__title mb-4" data-ghost={solidTitle}>
              <span className="feature-hero__title-solid">{solidTitle}</span>
              <span className="feature-hero__title-outline">
                {outlineTitle}
              </span>
            </h1>
            <Button
              as={Link}
              className="btn-primary-action btn-lg px-4 px-sm-5"
              to={buttonTo}
            >
              {buttonText}
              <FaArrowRight aria-hidden="true" />
            </Button>
          </Col>

          <Col xs={12} lg={7} className="order-0 order-lg-1">
            <div className="feature-hero__image-stage mx-auto">
              <img
                className="feature-hero__image d-block h-auto mx-auto object-fit-contain"
                src={image}
                alt={imageAlt}
              />
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
