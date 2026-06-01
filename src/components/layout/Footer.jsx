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
        <div className="footer__top">
          <Link to="/" className="footer__brand">
            <img src={logo} alt="PayPerHead Agents Logo" width="210" />
          </Link>
          <Link to="/sign" className="btn btn-primary-action footer__cta">
            <span>Get Started</span>
            <FaArrowRight aria-hidden="true" />
          </Link>
        </div>

        <Row className="footer__grid g-4">
          <Col lg={3} md={6}>
            <div className="footer__column">
              <h5>Explore</h5>
              <Nav className="flex-column">
                {exploreLinks.map((item) => (
                  <Nav.Link key={item.to} as={Link} to={item.to}>
                    {item.label}
                  </Nav.Link>
                ))}
              </Nav>
            </div>
          </Col>

          <Col lg={3} md={6}>
            <div className="footer__column">
              <h5>Services</h5>
              <Nav className="flex-column">
                {serviceLinks.map((item) => (
                  <Nav.Link key={item.to} as={Link} to={item.to}>
                    {item.label}
                  </Nav.Link>
                ))}
              </Nav>
            </div>
          </Col>

          <Col lg={3} md={6}>
            <div className="footer__column">
              <h5>Resources</h5>
              <Nav className="flex-column">
                {resourceLinks.map((item) => (
                  <Nav.Link key={item.to} as={Link} to={item.to}>
                    {item.label}
                  </Nav.Link>
                ))}
              </Nav>
            </div>
          </Col>

          <Col lg={3} md={6}>
            <div className="footer__column">
              <h5>Contact</h5>
              <a className="footer__contact-item" href="tel:18887742238">
                <span className="footer__contact-icon">
                  <FaPhoneAlt aria-hidden="true" />
                </span>
                <span>
                  <strong>Toll-Free Number</strong>
                  1-888-774-2238
                </span>
              </a>
              <a
                className="footer__contact-item"
                href="mailto:support@payperheadagents.com"
              >
                <span className="footer__contact-icon">
                  <FaEnvelope aria-hidden="true" />
                </span>
                <span>
                  <strong>Email</strong>
                  support@payperheadagents.com
                </span>
              </a>
            </div>
          </Col>
        </Row>

        <div className="footer__bottom">
          <span>
            Copyright {new Date().getFullYear()}{" "}
            <strong>PayPerHeadAgents.com</strong> All rights reserved.
          </span>
        </div>
      </Container>
    </footer>
  );
}
