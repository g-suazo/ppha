import { createElement, useEffect, useState } from "react";
import { Button, Container, Nav, Navbar, NavDropdown, Offcanvas } from "react-bootstrap";
import { FaDice, FaHome, FaInfoCircle, FaQuestionCircle } from "react-icons/fa";
import { MdContactMail, MdPlayCircle, MdSportsFootball } from "react-icons/md";
import { GiHorseHead, GiReceiveMoney } from "react-icons/gi";
import { Link, NavLink } from "react-router-dom";
import useCmsPage from "../../hooks/useCmsPage";
import Logo from "../../assets/Logo_payperheadagents.png";

const navItems = [
  { label: "Home", to: "/", icon: FaHome },
  {
    label: "Features",
    icon: GiReceiveMoney,
    items: [
      { label: "Pay Per Head", to: "/pay-head", icon: GiReceiveMoney },
      { label: "Sportsbook Solutions", to: "/sportsbook-solutions", icon: MdSportsFootball },
      { label: "Casino Solutions", to: "/casino-solutions", icon: FaDice },
      { label: "Horse Racing", to: "/horse-racing", icon: GiHorseHead },
    ],
  },
  { label: "About Us", to: "/about-us", icon: FaInfoCircle },
  { label: "FAQs", to: "/frequently-asked-questions", icon: FaQuestionCircle },
  { label: "Contact Us", to: "/contact-us", icon: MdContactMail },
];

export default function Header() {
  const { getBlocks } = useCmsPage("header");
  const p = getBlocks?.("p") || [];
  const [scrolled, setScrolled] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  const links = navItems.map((item, index) => ({
    ...item,
    label: p[index]?.content || item.label,
  }));

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 64);

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setShowMenu(false);

  return (
    <>
      <Navbar
        expand="lg"
        fixed="top"
        className={`navbar-custom ${scrolled ? "scrolled" : ""}`}
      >
        <Container className="navbar-custom__inner">
          <Navbar.Toggle
            aria-controls="main-menu"
            className="navbar-mobile-toggle d-lg-none"
            onClick={() => setShowMenu(true)}
          />

          <Navbar.Brand as={Link} to="/" className="navbar-logo">
            <img src={Logo} alt="PayPerHead Agents" />
          </Navbar.Brand>

          <Button as={Link} to="/sign" className="btn-primary-action navbar-mobile-cta d-lg-none">
            Get Started
          </Button>

          <Nav className="navbar-menu d-none d-lg-flex ms-auto">
            {links.map(({ label, to, items }) =>
              items ? (
                <NavDropdown key={label} title={label} className="navbar-dropdown">
                  {items.map((item, itemIndex) => (
                    <NavDropdown.Item
                      key={item.to}
                      as={Link}
                      to={item.to}
                      className={itemIndex < items.length - 1 ? "border-bottom" : ""}
                    >
                      {item.label}
                    </NavDropdown.Item>
                  ))}
                </NavDropdown>
              ) : (
                <Nav.Link key={to} as={NavLink} to={to} end={to === "/"}>
                  {label}
                </Nav.Link>
              ),
            )}
          </Nav>

          <Button as={Link} to="/demo" className="btn-outline-action navbar-cta d-none d-lg-inline-flex">
            Demo
          </Button>

          <Button as={Link} to="/sign" className="btn-primary-action navbar-cta d-none d-lg-inline-flex">
            Get Started
          </Button>
        </Container>
      </Navbar>

      <Offcanvas
        id="main-menu"
        show={showMenu}
        onHide={closeMenu}
        placement="start"
        className="offcanvas-custom"
      >
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>
            <span className="navbar-logo">
              <img src={Logo} alt="PayPerHead Agents" />
            </span>
          </Offcanvas.Title>
        </Offcanvas.Header>

        <Offcanvas.Body>
          <Nav className="navbar-menu flex-column">
            {links.map(({ label, to, icon: Icon, items }) =>
              items ? (
                <div className="offcanvas-custom__group" key={label}>
                  <span className="offcanvas-custom__group-title">
                    {createElement(Icon, {
                      "aria-hidden": true,
                      className: "offcanvas-custom__icon",
                    })}
                    {label}
                  </span>
                  <div className="offcanvas-custom__submenu">
                    {items.map((item) => (
                      <Nav.Link
                        key={item.to}
                        as={NavLink}
                        to={item.to}
                        className="offcanvas-custom__submenu-link"
                        onClick={closeMenu}
                      >
                        {createElement(item.icon, {
                          "aria-hidden": true,
                          className: "offcanvas-custom__submenu-icon",
                        })}
                        {item.label}
                      </Nav.Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Nav.Link key={to} as={NavLink} to={to} end={to === "/"} onClick={closeMenu}>
                  {createElement(Icon, {
                    "aria-hidden": true,
                    className: "offcanvas-custom__icon",
                  })}
                  {label}
                </Nav.Link>
              ),
            )}
            <Button as={Link} to="/demo" className="btn-outline-action mt-3" onClick={closeMenu}>
              Demo
            </Button>
            <Button as={Link} to="/sign" className="btn-primary-action mt-3" onClick={closeMenu}>
              Get Started
            </Button>
          </Nav>
        </Offcanvas.Body>
      </Offcanvas>
    </>
  );
}
