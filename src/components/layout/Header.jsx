import { createElement, useEffect, useState } from "react";
import {
  Button,
  Container,
  Nav,
  Navbar,
  NavDropdown,
  Offcanvas,
} from "react-bootstrap";
import {
  FaDice,
  FaHome,
  FaInfoCircle,
  FaMoon,
  FaQuestionCircle,
  FaSun,
} from "react-icons/fa";
import { MdContactMail, MdPlayCircle, MdSportsFootball } from "react-icons/md";
import { GiHorseHead, GiReceiveMoney } from "react-icons/gi";
import { Link, NavLink } from "react-router-dom";
import useCmsPage from "../../hooks/useCmsPage";
import Logo from "../../assets/Logo_payperheadagents.png";

function getImageSrc(image, fallbackImage) {
  return image?.url || image?.src || image?.content || fallbackImage;
}

export default function Header() {
  const { getBlocks } = useCmsPage("header");
  const p = getBlocks?.("p") || [];
  const h5 = getBlocks?.("h5") || [];
  const imgs = getBlocks?.("img") || [];
  const [scrolled, setScrolled] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || "dark",
  );

  const navItems = [
    { label: p[0]?.content || "Home", to: "/", icon: FaHome },
    {
      label: h5[0]?.content || "Features",
      icon: GiReceiveMoney,
      items: [
        { label: p[1]?.content || "Pay Per Head", to: "/pay-head", icon: GiReceiveMoney },
        {
          label: p[2]?.content || "Sportsbook Solutions",
          to: "/sportsbook-solutions",
          icon: MdSportsFootball,
        },
        { label: p[3]?.content || "Casino Solutions", to: "/casino-solutions", icon: FaDice },
        { label: p[4]?.content || "Horse Racing", to: "/horse-racing", icon: GiHorseHead },
      ],
    },
    { label: p[5]?.content || "About Us", to: "/about-us", icon: FaInfoCircle },
    {
      label: p[6]?.content || "FAQs",
      to: "/frequently-asked-questions",
      icon: FaQuestionCircle,
    },
    { label: p[7]?.content || "Contact Us", to: "/contact-us", icon: MdContactMail },
  ];

  const links = navItems;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 64);

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("ppha-theme", theme);
  }, [theme]);

  const closeMenu = () => setShowMenu(false);
  const toggleTheme = () => {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  };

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
            <img src={getImageSrc(imgs[0], Logo)} alt="PayPerHead Agents" />
          </Navbar.Brand>

          <Button
            as={Link}
            to="/get-started"
            className="btn-primary-action navbar-mobile-cta d-lg-none"
          >{p[9]?.content || "Get Started"}
          </Button>

          <Nav className="navbar-menu d-none d-lg-flex ms-auto">
            {links.map(({ label, to, items }) =>
              items ? (
                <NavDropdown
                  key={label}
                  title={label}
                  className="navbar-dropdown"
                >
                  {items.map((item, itemIndex) => (
                    <NavDropdown.Item
                      key={item.to}
                      as={Link}
                      to={item.to}
                      className={
                        itemIndex < items.length - 1 ? "border-bottom" : ""
                      }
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

          <Button
            as={Link}
            to="/demo"
            className="btn-outline-action navbar-cta d-none d-lg-inline-flex"
          >  {p[8]?.content || "Demo"}
          </Button>

          <Button
            as={Link}
            to="/get-started"
            className="btn-primary-action navbar-cta d-none d-lg-inline-flex"
          > {p[9]?.content || "Get Started"}
          </Button>
          <Button
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            aria-pressed={theme === "light"}
            className="navbar-theme-toggle d-none d-lg-inline-flex"
            onClick={toggleTheme}
            title={theme === "dark" ? "Light mode" : "Dark mode"}
            type="button"
            variant="outline-action"
          >
            {theme === "dark" ? <FaSun aria-hidden="true" /> : <FaMoon aria-hidden="true" />}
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
              <img src={getImageSrc(imgs[0], Logo)} alt="PayPerHead Agents" />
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
                <Nav.Link
                  key={to}
                  as={NavLink}
                  to={to}
                  end={to === "/"}
                  onClick={closeMenu}
                >
                  {createElement(Icon, {
                    "aria-hidden": true,
                    className: "offcanvas-custom__icon",
                  })}
                  {label}
                </Nav.Link>
              ),
            )}
            <Button
              as={Link}
              to="/demo"
              className="btn-outline-action mt-3"
              onClick={closeMenu}
            > {p[8]?.content || "Demo"}
            </Button>
            <Button
              as={Link}
              to="/get-started"
              className="btn-primary-action mt-3"
              onClick={closeMenu}
            > {p[9]?.content || "Get Started"}
            </Button>
            <Button
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              aria-pressed={theme === "light"}
              className="offcanvas-custom__theme-toggle mt-3"
              onClick={toggleTheme}
              type="button"
              variant="outline-action"
            >
              {theme === "dark" ? <FaSun aria-hidden="true" /> : <FaMoon aria-hidden="true" />}
              <span>{theme === "dark" ? "Light mode" : "Dark mode"}</span>
            </Button>
          </Nav>
        </Offcanvas.Body>
      </Offcanvas>
    </>
  );
}
