import { Col, Container, Nav, Row } from "react-bootstrap";
import { FaArrowRight, FaEnvelope, FaPhoneAlt } from "react-icons/fa";
import { Link } from "react-router-dom";
import logo from "../../assets/Logo_payperheadagents.png";
import useCmsPage from "../../hooks/useCmsPage";

function getImageSrc(image, fallbackImage) {
  return image?.url || image?.src || image?.content || fallbackImage;
}

export default function Footer() {
  const { getBlocks, renderHtml } = useCmsPage("footer");
  const p = getBlocks?.("p") || [];
  const h5 = getBlocks?.("h5") || [];
  const divs = getBlocks?.("div") || [];
  const imgs = getBlocks?.("img") || [];

  const exploreLinks = [
    { label: p[0]?.content ?? "About Us", to: "/about-us" },
    { label: p[1]?.content ?? "Contact Us", to: "/contact-us" },
    { label: p[2]?.content ?? "Get Started", to: "/get-started" },
    { label: p[3]?.content ?? "Demo", to: "/demo" },
  ];

  const serviceLinks = [
    { label: p[4]?.content ?? "Pay Per Head", to: "/pay-head" },
    { label: p[5]?.content ?? "Sportsbook Solutions", to: "/sportsbook-solutions" },
    { label: p[6]?.content ?? "Casino Solutions", to: "/casino-solutions" },
    { label: p[7]?.content ?? "Horse Racing", to: "/horse-racing" },
  ];

  const resourceLinks = [
    { label: p[8]?.content ?? "FAQs", to: "/frequently-asked-questions" },
    { label: p[9]?.content ?? "Terms of Use", to: "/terms-use" },
    { label: p[10]?.content ?? "Privacy Policy", to: "/privacy-policy" },
    { label: p[11]?.content ?? "Responsible Gambling", to: "/responsible-gambling" },
  ];

  return (
    <footer className="footer">
      <Container>
        <div className="d-flex flex-column flex-md-row align-items-center justify-content-between gap-3 border-bottom pb-4 pb-lg-5 mb-4 mb-lg-5">
          <Link to="/" className="footer__brand">
            <img src={getImageSrc(imgs[0], logo)} alt="PayPerHead Agents Logo" width="210" />
          </Link>
          <div className="footer__actions d-flex flex-column flex-sm-row gap-2 align-self-stretch align-self-md-center">
            <Link
              to="/get-started"
              className="btn btn-primary-action d-inline-flex align-items-center justify-content-center gap-2 flex-shrink-0"
            >
              <span>{divs[0]?.content ?? "Get Started"}</span>
              <FaArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>

        <Row className="g-4 align-items-stretch text-center text-md-start">
          <Col xs={6} lg={3}>
            <div className="h-100 pe-lg-4">
             <h5>{h5[0]?.content ?? "Explore"}</h5>
              <Nav className="flex-column align-items-center align-items-md-start">
                {exploreLinks.map((item) => (
                  <Nav.Link key={item.to} as={Link} to={item.to}>
                    {item.label}
                  </Nav.Link>
                ))}
              </Nav>
            </div>
          </Col>

          <Col xs={6} lg={3}>
            <div className="h-100 pe-lg-4">
              <h5>{h5[1]?.content ?? "Services"}</h5>
              <Nav className="flex-column align-items-center align-items-md-start">
                {serviceLinks.map((item) => (
                  <Nav.Link key={item.to} as={Link} to={item.to}>
                    {item.label}
                  </Nav.Link>
                ))}
              </Nav>
            </div>
          </Col>

          <Col xs={12} md={6} lg={3}>
            <div className="footer__mobile-border h-100 pe-lg-4 border-top pt-4 pt-md-0">
              <h5>{h5[2]?.content ?? "Resources"}</h5>
              <Nav className="flex-column align-items-center align-items-md-start">
                {resourceLinks.map((item) => (
                  <Nav.Link key={item.to} as={Link} to={item.to}>
                    {item.label}
                  </Nav.Link>
                ))}
              </Nav>
            </div>
          </Col>

          <Col xs={12} md={6} lg={3}>
            <div className="footer__mobile-border h-100 pe-lg-4 border-top pt-4 pt-md-0">
              <h5 className="text-center text-lg-start">{h5[3]?.content ?? "Contact"}</h5>
              <Col xs={9} md={12} className="mx-auto">
                <a
                  className=" footer__contact-item d-flex align-items-start  gap-3 py-3 text-decoration-none text-start"
                  href="tel:18887742238"
                >
                  <span className="footer__contact-icon d-inline-flex align-items-center justify-content-center flex-shrink-0">
                    <FaPhoneAlt aria-hidden="true" />
                  </span>
                  <span className="footer__contact-item d-grid gap-1 small text-break">
                    <strong className="d-block">{divs[1]?.content ?? "Toll-Free Number"}</strong>
                   {p[12]?.content ?? "1-888-774-2238"}
                  </span>
                </a>
                <a
                  className=" footer__contact-item d-flex align-items-start gap-3 py-3 text-decoration-none text-start"
                  href="mailto:support@payperheadagents.com"
                >
                  <span className="footer__contact-icon d-inline-flex align-items-center justify-content-center flex-shrink-0">
                    <FaEnvelope aria-hidden="true" />
                  </span>
                  <span className="d-grid gap-1 small text-break">
                    <strong className="d-block">{divs[2]?.content ?? "Email"}</strong>
                    {p[13]?.content ?? "support@payperheadagents.com"}
                  </span>
                </a>
              </Col>
            </div>
          </Col>
        </Row>

        <div className="footer__bottom d-flex justify-content-center text-center border-top mt-4 mt-lg-5 pt-3">
          <span>
           {divs[3]?.content ?? "Copyright"} {new Date().getFullYear()}{" "}
           <span
             dangerouslySetInnerHTML={renderHtml(
               divs[4]?.content ??
                 "<strong>PayPerHeadAgents.com</strong> All rights reserved.",
             )}
           />
          </span>
        </div>
      </Container>
    </footer>
  );
}
