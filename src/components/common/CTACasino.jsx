import { Col, Container, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import ctaCasinoImage from "../../assets/cta-img/cta-casino.png";
import useInViewOnce from "../../hooks/useInViewOnce.js";
import useCmsPage from "../../hooks/useCmsPage.js";

export default function CTACasino({
  title,
  text,
  buttonText,
  buttonTo = "/get-started",
  imageAlt,
}) {
  const mediaRef = useInViewOnce();
  const { getBlocks, renderHtml } = useCmsPage("Content", { title: "CTA Info" });
  const h1 = getBlocks("h1");
  const p = getBlocks("p");
  const h5 = getBlocks("h5");
  const imgs = getBlocks("img");
  const image = imgs[0];
  const resolvedTitle = title ?? h1[0]?.content ?? "Get Started Today";
  const resolvedText = text ?? p[0]?.content ?? "Enhance your sportsbook with our comprehensive casino solutions.";
  const resolvedButtonText = buttonText ?? h5[0]?.content ?? "Get Started";

  return (
    <section className="cta-casino reveal-section reveal-animate">
      <Container>
        <Row className="align-items-center justify-content-center g-4">
          <Col xs={12} lg={5}>
            <div className="cta-casino__content">
              <h2 dangerouslySetInnerHTML={renderHtml(resolvedTitle)} />
              <p dangerouslySetInnerHTML={renderHtml(resolvedText)} />
              <Link className="btn btn-outline-action cta-casino__button" to={buttonTo}>
                <span dangerouslySetInnerHTML={renderHtml(resolvedButtonText)} />
              </Link>
            </div>
          </Col>
          <Col xs={12} lg={7}>
            <div className="cta-casino__media cta-casino__media--reveal" ref={mediaRef}>
              <img
                className="img-fluid"
                src={image?.src || image?.url || ctaCasinoImage}
                alt={imageAlt ?? image?.alt ?? "Casino solutions"}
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
