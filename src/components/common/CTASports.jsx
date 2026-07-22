import { Col, Container, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import ctaSportImage from "../../assets/cta-img/closing-pages-sportsbook.png";
import useInViewOnce from "../../hooks/useInViewOnce.js";
import useCmsPage from "../../hooks/useCmsPage.js";

export default function CTASports({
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
  const image = imgs[1];
  const resolvedTitle = title ?? h1[0]?.content ?? "Get Started Today";
  const resolvedText = text ?? p[1]?.content ?? "Join the growing number of bookies who trust PayPerHeadAgents.com for their sportsbook solutions.";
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
                src={image?.src || image?.url || ctaSportImage}
                alt={imageAlt ?? image?.alt ?? "Sportsbook solutions"}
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
