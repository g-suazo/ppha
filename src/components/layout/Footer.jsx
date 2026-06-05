import { Col, Container, Nav, Row } from "react-bootstrap";
import { FaArrowRight, FaEnvelope, FaPhoneAlt } from "react-icons/fa";
import { Link } from "react-router-dom";
import logo from "../../assets/Logo_payperheadagents.png";

const exploreLinks = [
  { label: "About Us", to: "/about-us" },
  { label: "Contact Us", to: "/contact-us" },
  { label: "Get Started", to: "/sign" },
  { label: "Demo", to: "/demo" },
];

const serviceLinks = [
  { label: "Pay Per Head", to: "/pay-head" },
  { label: "Sportsbook Solutions", to: "/sportsbook-solutions" },
  { label: "Casino Solutions", to: "/casino-solutions" },
  { label: "Horse Racing", to: "/horse-racing" },
];

const resourceLinks = [
  { label: "FAQs", to: "/frequently-asked-questions" },
  { label: "Terms of Use", to: "/terms-use" },
  { label: "Privacy Policy", to: "/privacy-policy" },
  { label: "Responsible Gambling", to: "/responsible-gambling" },
];

export default function Footer() {
  return (
    <footer className="footer">
      <Container>
        <div className="d-flex flex-column flex-md-row align-items-center justify-content-between gap-3 border-bottom pb-4 pb-lg-5 mb-4 mb-lg-5">
          <Link to="/" className="footer__brand">
            <img src={logo} alt="PayPerHead Agents Logo" width="210" />
          </Link>
          <Link
            to="/sign"
            className="btn btn-primary-action d-inline-flex align-items-center justify-content-center gap-2 flex-shrink-0 align-self-stretch align-self-md-center"
          >
            <span>Get Started</span>
            <FaArrowRight aria-hidden="true" />
          </Link>
        </div>

        <Row className="g-4 align-items-stretch text-center text-md-start">
          <Col xs={6} lg={3}>
            <div className="h-100 pe-lg-4">
              <h5>Explore</h5>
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
              <h5>Services</h5>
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
              <h5>Resources</h5>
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
              <h5 className="text-center text-lg-start">Contact</h5>
              <Col xs={9} md={12} className="mx-auto">
              <a
                className=" footer__contact-item d-flex align-items-start  gap-3 py-3 text-decoration-none text-start"
                href="tel:18887742238"
              >
                <span className="footer__contact-icon d-inline-flex align-items-center justify-content-center flex-shrink-0">
                  <FaPhoneAlt aria-hidden="true" />
                </span>
                <span className="footer__contact-item d-grid gap-1 small text-break">
                  <strong className="d-block">Toll-Free Number</strong>
                  1-888-774-2238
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
                  <strong className="d-block">Email</strong>
                  support@payperheadagents.com
                </span>
              </a>
              </Col>
            </div>
          </Col>
        </Row>

        <div className="footer__bottom d-flex justify-content-center text-center border-top mt-4 mt-lg-5 pt-3">
          <span>
            Copyright {new Date().getFullYear()}{" "}
            <strong>PayPerHeadAgents.com</strong> All rights reserved.
          </span>
        </div>
      </Container>
    </footer>
  );
}
