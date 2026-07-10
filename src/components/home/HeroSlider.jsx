import { createElement } from "react";
import { Button, Col, Container, Row } from "react-bootstrap";
import Carousel from "react-bootstrap/Carousel";
import { FaCheckCircle, FaCog } from "react-icons/fa";
import { Link } from "react-router-dom";

import slide1 from "../../assets/hero/PPHA_hero_prop-builder-image.png";
import slidebg1 from "../../assets/hero/PPHA_main-banner_prop-builder-BG.jpg";
import slide1Mobile from "../../assets/hero/PPHA_hero_prop-builder-image.png";
import slidebg1Mobile from "../../assets/hero/PPHA_main-banner_prop-builder-mobile-BG.jpg";
import slide2 from "../../assets/hero/Payperheadagents_Casino-image.png";
import slidebg2 from "../../assets/hero/Payperheadagents_BG.jpg";
import slide2Mobile from "../../assets/hero/Payperheadagents_Casino-image-mobile.png";
import slidebg2Mobile from "../../assets/hero/Payperheadagents_BG-mobile.jpg";
import slide3 from "../../assets/hero/PPHA_banner_sportsbook-image.png";
import slide4 from "../../assets/hero/PPHA_banner_mobile-solution.png";
import slidebg3 from "../../assets/hero/PPHA_main-banner_prop-builder-BG-left.jpg";

const slides = [
  {
    id: "prop-builder",
    background: slidebg1,
    mobileBackground: slidebg1Mobile,
    foreground: slide1,
    mobileForeground: slide1Mobile,
    alt: "PayPerHead Agents platform overview",
    layout: "split",
    eyebrow: "Launch",
    title: "Custom Props",
    highlight: "With The New Builder",
    subtitle: "",
    description: "",
    features: [
      { icon: FaCheckCircle, label: "Quick Picks" },
      { icon: FaCog, label: "Build Mode" },
    ],
    cta: "Start Building Props",
    to: "/sign",
  },
  {
    id: "casino-catalog",
    background: slidebg2,
    mobileBackground: slidebg2Mobile,
    foreground: slide2,
    mobileForeground: slide2Mobile,
    alt: "Sportsbook solutions for agents",
    layout: "split-left",
    eyebrow: "1000+ Casino Titles",
    title: "Available Now",
    subtitle: "Offer A Complete Casino Experience",
    description: "Give players access to a deep catalog of casino games built to keep engagement high.",
    cta: "Check Our Casino Catalog Now",
    to: "/sign",
  },
  {
    id: "sportsbook",
    background: slidebg1,
    mobileBackground: slidebg1Mobile,
    foreground: slide3,
    mobileForeground: slide3,
    alt: "PayPerHead Agents platform overview",
    layout: "split",
    eyebrow: "Launch Your ",
    title: "Sportsbook Today",
    highlight: "",
    subtitle: "Get Started with Our Top-Tier Pay Per Head Services",
    description: "Grow your business effortlessly with expert support and avanced tools. Partner with us today and unlock the full potential of your operations",
    cta: "Get Started Now",
    to: "/sign",
  },
  {
    id: "mobile-sportsbook",
    background: slidebg3,
    mobileBackground: slidebg2Mobile,
    foreground: slide4,
    mobileForeground: slide4,
    alt: "Sportsbook solutions for mobile",
    layout: "split-left",
    eyebrow: "Maximize Profits with a",
    title: "Mobile Bettings Solution",
    subtitle: "Empower Your Customers to Bet On-the-Go",
    description: "Our mobile-optimized platform allows your clients to place bets anytime, anywhere. Increase engagement and revenue with our secure, user-friendly mobile betting solutions",
    cta: "Sign Up Today!",
    to: "/sign",
  },
];

export default function HeroSlider() {
  const renderText = (slide, isSplitLeft) => (
    <Col
      md={7}
      lg={7}
      className={[
        "hero-slider__text-col d-flex flex-column justify-content-center",
        "align-items-center text-center",
        isSplitLeft ? "align-items-md-start text-md-start" : "align-items-md-end text-md-end",
        isSplitLeft ? "align-items-lg-start text-lg-start" : "align-items-lg-end text-lg-end",
      ].join(" ")}
    >
      <div
        className={[
          "hero-slider__headline",
          "hero-slider__headline--split",
        ].filter(Boolean).join(" ")}
      >
        <span>{slide.eyebrow}</span>
        <strong>{slide.title}</strong>
        {slide.highlight && <span>{slide.highlight}</span>}
        {(slide.subtitle || slide.description) && (
          <div
            className={[
              "hero-slider__details",
              isSplitLeft ? "hero-slider__details--left" : "hero-slider__details--right",
            ].join(" ")}
          >
            {slide.subtitle && <h2>{slide.subtitle}</h2>}
            {slide.description && <p>{slide.description}</p>}
          </div>
        )}
        {slide.features && (
          <div
            className={[
              "hero-slider__features",
              isSplitLeft ? "justify-content-md-start" : "justify-content-md-end",
              isSplitLeft ? "justify-content-lg-start" : "justify-content-lg-end",
            ].join(" ")}
          >
            {slide.features.map(({ icon: Icon, label }) => (
              <span
                className={isSplitLeft ? "align-items-lg-start text-lg-start" : ""}
                key={label}
              >
                {createElement(Icon, { "aria-hidden": true })}
                {label}
              </span>
            ))}
          </div>
        )}
      </div>

      <div
        className={[
          "hero-slider__copy d-flex flex-column align-items-center",
          "hero-slider__copy--split",
          "mt-2 mt-lg-0",
          isSplitLeft ? "align-items-md-start" : "align-items-md-end",
          isSplitLeft ? "align-items-lg-start" : "align-items-lg-end",
        ].filter(Boolean).join(" ")}
      >
        <Button as={Link} to={slide.to} className="btn-primary-action mt-2 mt-lg-5">
          {slide.cta}
        </Button>
      </div>
    </Col>
  );

  const renderMedia = (slide) => (
    <Col md={5} lg={5} className="hero-slider__media-col d-flex align-items-end justify-content-center">
      <picture className="hero-slider__media-picture">
        <source media="(max-width: 575.98px)" srcSet={slide.mobileForeground} />
        <img
          src={slide.foreground}
          className="hero-slider__media img-fluid"
          alt=""
          aria-hidden="true"
        />
      </picture>
    </Col>
  );

  return (
    <Carousel fade className="hero-slider">
      {slides.map((slide) => {
        const isSplitLeft = slide.layout === "split-left";

        return (
          <Carousel.Item
            key={slide.id}
            className={[
              "hero-slider__item--split",
              `hero-slider__item--${slide.id}`,
              isSplitLeft ? "hero-slider__item--split-left" : "",
            ].filter(Boolean).join(" ")}
          >
            <picture>
              <source media="(max-width: 575.98px)" srcSet={slide.mobileBackground} />
              <img src={slide.background} className="hero-slider__bg d-block w-100" alt={slide.alt} />
            </picture>
            <Container fluid className="hero-slider__content hero-slider__content--split">
              <Row className="align-items-center h-100 g-0 g-md-4 justify-content-between">
                {isSplitLeft ? (
                  <>
                    {renderText(slide, isSplitLeft)}
                    {renderMedia(slide)}
                  </>
                ) : (
                  <>
                    {renderMedia(slide)}
                    {renderText(slide, isSplitLeft)}
                  </>
                )}
              </Row>
            </Container>
          </Carousel.Item>
        );
      })}
    </Carousel>
  );
}
